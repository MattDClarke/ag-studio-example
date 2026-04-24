import { createServerFn } from '@tanstack/react-start'

export const TRACKED_PACKAGES = [
  { name: 'ag-grid-community', product: 'AG Grid', type: 'Community' },
  { name: 'ag-grid-react', product: 'AG Grid', type: 'React Wrapper' },
  { name: 'ag-grid-enterprise', product: 'AG Grid', type: 'Enterprise' },
  { name: 'ag-charts-community', product: 'AG Charts', type: 'Community' },
  { name: 'ag-charts-enterprise', product: 'AG Charts', type: 'Enterprise' },
  { name: 'ag-charts-react', product: 'AG Charts', type: 'React Wrapper' },
] as const

export const PRODUCTS = Array.from(
  new Set(TRACKED_PACKAGES.map((p) => p.product)),
)

export interface DailyDownload {
  date: string
  package: string
  downloads: number
  product: string
  type: string
}

export interface PackageSummary {
  package: string
  totalDownloads: number
  avgDaily: number
  maxDaily: number
  minDaily: number
  product: string
  type: string
}

export interface NpmDownloadData {
  dailyDownloads: Array<DailyDownload>
  packageSummaries: Array<PackageSummary>
}

interface NpmRangeResponse {
  [packageName: string]: {
    package: string
    start: string
    end: string
    downloads: Array<{ day: string; downloads: number }>
  }
}

export const fetchNpmDownloadData = createServerFn({ method: 'GET' }).handler(
  async (): Promise<NpmDownloadData> => {
    const packageList = TRACKED_PACKAGES.map((p) => p.name).join(',')
    const url = `https://api.npmjs.org/downloads/range/last-year/${packageList}`

    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(
        `NPM API error: ${response.status} ${response.statusText}`,
      )
    }

    const json = (await response.json()) as NpmRangeResponse

    const dailyDownloads: Array<DailyDownload> = []
    for (const pkg of TRACKED_PACKAGES) {
      for (const { day, downloads } of json[pkg.name].downloads) {
        dailyDownloads.push({
          date: day,
          package: pkg.name,
          downloads,
          product: pkg.product,
          type: pkg.type,
        })
      }
    }

    const packageSummaries: Array<PackageSummary> = TRACKED_PACKAGES.map(
      (pkg) => {
        const counts = dailyDownloads
          .filter((row) => row.package === pkg.name)
          .map((row) => row.downloads)
        const total = counts.reduce((a, b) => a + b, 0)
        return {
          package: pkg.name,
          totalDownloads: total,
          avgDaily: Math.round(total / counts.length),
          maxDaily: Math.max(...counts),
          minDaily: Math.min(...counts),
          product: pkg.product,
          type: pkg.type,
        }
      },
    )

    return { dailyDownloads, packageSummaries }
  },
)