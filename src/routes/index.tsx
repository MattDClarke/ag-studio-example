import { createFileRoute } from '@tanstack/react-router'
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'

import type {
  AgPageState,
  AgReportState,
  AgStudioStateUpdatedEvent,
} from 'ag-studio'
import type { AgStudioRef } from 'ag-studio-react'
import { fetchNpmDownloadData } from '~/server/npm-downloads'
import { buildDataSources } from '~/studio-config/data-sources'
import {
  INITIAL_REPORT_PAGE_IDS,
  INITIAL_REPORT_PAGE_NAMES,
  INITIAL_REPORT_STATE,
} from '~/studio-config/initial-report-state'
import { Sidebar } from '~/components/Sidebar'
import { CreatePageDialog } from '~/components/CreatePageDialog'
import { theme } from '~/studio-config/theme'
import { AppHeader } from '~/components/AppHeader'

const AgStudio = lazy(() =>
  import('ag-studio-react').then((mod) => ({ default: mod.AgStudio })),
)

export const Route = createFileRoute('/')({
  loader: () => fetchNpmDownloadData(),
  component: App,
})

function App() {
  const npmData = Route.useLoaderData()
  const studioRef = useRef<AgStudioRef>(null)
  const [reportState, setReportState] =
    useState<AgReportState>(INITIAL_REPORT_STATE)
  const [pageNames, setPageNames] = useState<Record<string, string>>(
    INITIAL_REPORT_PAGE_NAMES,
  )
  const [dialogOpen, setDialogOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [mode, setMode] = useState<'view' | 'edit'>('view')
  
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  const dataSources = useMemo(() => buildDataSources(npmData), [npmData])

  const pages = useMemo(
    () =>
      reportState.pages.map((page) => ({
        id: page.id,
        name: pageNames[page.id] ?? page.id,
        isInitial: INITIAL_REPORT_PAGE_IDS.includes(page.id),
      })),
    [reportState.pages, pageNames],
  )

  function selectPage(pageId: string) {
    const api = studioRef.current?.api
    if (!api) return
    api.setState({ ...api.getState(), selectedPageId: pageId })
  }

  function createPage(name: string) {
    const api = studioRef.current?.api
    if (!api) return

    const id = `custom-${Date.now().toString(36)}`
    const newPage: AgPageState = {
      id,
      widgets: {},
      widgetLayout: {},
      filter: { page: [], widget: {} },
    }

    setPageNames((prev) => ({ ...prev, [id]: name }))

    const current = api.getState()
    api.setState({
      ...current,
      pages: [...current.pages, newPage],
      selectedPageId: id,
    })

    setDialogOpen(false)
    setMode('edit')
  }

  function deletePage(pageId: string) {
    const api = studioRef.current?.api
    if (!api) return

    setPageNames((prev) => {
      const next = { ...prev }
      delete next[pageId]
      return next
    })

    const current = api.getState()
    const newPages = current.pages.filter((p) => p.id !== pageId)
    const newState = {
      ...current,
      pages: newPages,
      selectedPageId:
        current.selectedPageId === pageId
          ? (newPages[0]?.id ?? '')
          : current.selectedPageId,
    }
    api.setState(newState)
    setReportState(newState)
  }

  function handleStateUpdated(event: AgStudioStateUpdatedEvent) {
    setReportState(event.state)
  }

  return (
    <div
      className="app-layout"
      data-ag-theme-mode={isDark ? 'custom-dark' : 'custom-light'}
    >
      <Sidebar
        reportName="NPM Downloads"
        pages={pages}
        activePageId={reportState.selectedPageId}
        onSelectPage={selectPage}
        onCreatePage={() => setDialogOpen(true)}
        onDeletePage={deletePage}
      />
      <div className="app-main">
        <AppHeader
          mode={mode}
          onModeChange={setMode}
          isDark={isDark}
          onToggleDark={() => setIsDark((d) => !d)}
        />
        <div className="app-content">
          <Suspense fallback={null}>
            <AgStudio
              ref={studioRef}
              mode={mode}
              theme={theme}
              data={dataSources}
              initialState={INITIAL_REPORT_STATE}
              onStateUpdated={handleStateUpdated}
            />
          </Suspense>
        </div>
      </div>
      <CreatePageDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onCreate={createPage}
      />
    </div>
  )
}