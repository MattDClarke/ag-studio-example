interface Page {
  id: string
  name: string
  isInitial: boolean
}

interface SidebarProps {
  reportName: string
  pages: Array<Page>
  activePageId: string
  onSelectPage: (id: string) => void
  onCreatePage: () => void
  onDeletePage: (id: string) => void
}

export function Sidebar({
  reportName,
  pages,
  activePageId,
  onSelectPage,
  onCreatePage,
  onDeletePage,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <nav>
        <div className="sidebar-section-label">{reportName}</div>
        {pages.map((page) => (
          <button
            key={page.id}
            type="button"
            className={`sidebar-link${page.id === activePageId ? ' active' : ''}`}
            onClick={() => onSelectPage(page.id)}
          >
            <span>{page.name}</span>
            {!page.isInitial && (
              <span
                role="button"
                tabIndex={0}
                className="sidebar-delete-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  onDeletePage(page.id)
                }}
              >
                &times;
              </span>
            )}
          </button>
        ))}
      </nav>
      <button
        type="button"
        className="sidebar-create-btn"
        onClick={onCreatePage}
      >
        + Create Page
      </button>
    </aside>
  )
}