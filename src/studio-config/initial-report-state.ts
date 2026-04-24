import type { AgPageState, AgReportState } from 'ag-studio'

// ─── Page 1: Overview ────────────────────────────────────────────────────────
// This page provides an overview of NPM downloads for AG Grid and AG Charts,
// with a focus on trends over time and distribution by package.
const overviewPage: AgPageState = {
  id: 'overview',
  widgets: {
    '3': {
      type: 'button-filter',
      dataMapping: {
        value: [
          {
            id: 'daily-downloads.product',
          },
        ],
      },
      format: {},
    },
    header: {
      type: 'text',
      dataMapping: {},
      format: {
        style: {
          text: 'NPM Downloads Overview',
          textAlign: 'left',
        },
        title: {
          text: 'NPM Downloads Overview',
        },
      },
    },
    'date-filter': {
      type: 'date-filter',
      dataMapping: {
        value: [
          {
            id: 'daily-downloads.date',
          },
        ],
      },
      format: {
        title: {
          enabled: false,
        },
        subtitle: {
          enabled: false,
        },
        caption: {
          enabled: false,
        },
      },
    },
    'kpi-total': {
      type: 'value',
      dataMapping: {
        value: [
          {
            id: 'daily-downloads.downloads',
            aggregation: 'sum',
          },
        ],
      },
      format: {
        title: {
          enabled: true,
          text: 'Total Downloads',
        },
      },
    },
    'kpi-avg': {
      type: 'value',
      dataMapping: {
        value: [
          {
            id: 'daily-downloads.downloads',
            aggregation: 'avg',
          },
        ],
      },
      format: {
        title: {
          enabled: true,
          text: 'Avg Daily',
        },
      },
    },
    'kpi-peak': {
      type: 'value',
      dataMapping: {
        value: [
          {
            id: 'daily-downloads.downloads',
            aggregation: 'max',
          },
        ],
      },
      format: {
        title: {
          enabled: true,
          text: 'Peak Day',
        },
      },
    },
    'chart-line': {
      type: 'line-chart',
      dataMapping: {
        categoryKey: [
          {
            id: 'daily-downloads.date',
          },
        ],
        valueKey: [
          {
            id: 'daily-downloads.downloads',
            aggregation: 'sum',
          },
        ],
        tooltipKey: [],
      },
      format: {
        style: {
          theme: {
            common: {
              navigator: {
                enabled: true,
              },
            },
            line: {
              series: {
                marker: {
                  enabled: false,
                },
              },
            },
          },
          custom: {
            categoryAxisMode: 'categorical',
          },
        },
        title: {
          enabled: true,
          text: 'Cumulative Download Trends',
        },
      },
    },
    'chart-donut': {
      type: 'donut-chart',
      dataMapping: {
        categoryKey: [
          {
            id: 'daily-downloads.package',
          },
        ],
        valueKey: [
          {
            id: 'daily-downloads.downloads',
            aggregation: 'sum',
          },
        ],
        tooltipKey: [],
      },
      format: {
        crossFilter: 'filter',
        title: {
          enabled: true,
          text: 'Downloads by Package',
        },
      },
    },
    'grid-summary': {
      type: 'grid',
      dataMapping: {
        cols: [
          {
            id: 'package-summary.package',
          },
          {
            id: 'package-summary.product',
          },
          {
            id: 'package-summary.type',
          },
          {
            id: 'package-summary.totalDownloads',
          },
          {
            id: 'package-summary.avgDaily',
          },
          {
            id: 'package-summary.maxDaily',
          },
        ],
      },
      format: {
        crossFilter: 'highlight',
        title: {
          enabled: true,
          text: 'Package Summary',
        },
      },
    },
  },
  widgetLayout: {
    '3': {
      xTrack: 7,
      yTrack: 0,
      xSpan: 6,
      ySpan: 7,
    },
    header: {
      xTrack: 0,
      yTrack: 0,
      xSpan: 7,
      ySpan: 7,
    },
    'date-filter': {
      xTrack: 13,
      yTrack: 0,
      xSpan: 11,
      ySpan: 7,
    },
    'kpi-total': {
      xTrack: 0,
      yTrack: 7,
      xSpan: 8,
      ySpan: 8,
    },
    'kpi-avg': {
      xTrack: 8,
      yTrack: 7,
      xSpan: 8,
      ySpan: 8,
    },
    'kpi-peak': {
      xTrack: 16,
      yTrack: 7,
      xSpan: 8,
      ySpan: 8,
    },
    'chart-line': {
      xTrack: 0,
      yTrack: 15,
      xSpan: 14,
      ySpan: 18,
    },
    'chart-donut': {
      xTrack: 14,
      yTrack: 15,
      xSpan: 10,
      ySpan: 18,
    },
    'grid-summary': {
      xTrack: 0,
      yTrack: 33,
      xSpan: 24,
      ySpan: 15,
    },
  },
  filter: {
    page: [],
    widget: {},
  },
}

// ─── Page 2: Product Comparison ────────────────────────────────────────────────────────
// This page compares the downloads of AG Grid and AG Charts, using a line chart to show
// trends over time, a donut chart to show total downloads, value widgets for key metrics,
// and a grid for detailed data. A date filter allows users to adjust the time period for
// all widgets on the page.

const productComparisonPage: AgPageState = {
  id: 'product_comparison',
  widgets: {
    'comparison-header': {
      type: 'text',
      dataMapping: {},
      format: {
        style: {
          text: 'Grid vs. Charts Comparison',
        },
      },
    },
    'comparison-date-filter': {
      type: 'date-filter',
      dataMapping: {
        value: [
          {
            id: 'daily-downloads.date',
          },
        ],
      },
      format: {},
    },
    'comparison-line-chart': {
      type: 'line-chart',
      dataMapping: {
        categoryKey: [
          {
            id: 'daily-downloads.date',
          },
        ],
        valueKey: [
          {
            id: 'ag-grid-downloads',
          },
          {
            id: 'ag-charts-downloads',
          },
        ],
        tooltipKey: [],
      },
      format: {
        style: {
          custom: {
            crosshair: {
              enabled: true,
            },
            valueAxis: {
              position: 'bottom',
            },
          },
          theme: {
            common: {
              navigator: {
                enabled: true,
              },
              legend: {
                enabled: true,
              },
            },
            line: {
              series: {
                marker: {
                  enabled: false,
                },
                label: {
                  fontFamily: '"Source Sans 3", sans-serif',
                  fontSize: 12,
                  fontWeight: 'normal',
                  fontStyle: 'normal',
                },
              },
            },
          },
        },
        title: {
          enabled: true,
          text: 'AG Grid vs. AG Charts Downloads',
        },
      },
    },
    'comparison-donut': {
      type: 'donut-chart',
      dataMapping: {
        categoryKey: [
          {
            id: 'daily-downloads.product',
          },
        ],
        valueKey: [
          {
            id: 'package-summary.totalDownloads',
            aggregation: 'sum',
          },
        ],
        tooltipKey: [],
      },
      format: {
        title: {
          enabled: true,
          text: 'Total Downloads',
        },
      },
    },
    'kpi-grid': {
      type: 'value',
      dataMapping: {
        value: [
          {
            id: 'daily-downloads.downloads',
            aggregation: 'sum',
          },
        ],
      },
      format: {
        title: {
          enabled: true,
          text: 'Grid Downloads',
        },
      },
    },
    'kpi-charts': {
      type: 'value',
      dataMapping: {
        value: [
          {
            id: 'daily-downloads.downloads',
            aggregation: 'sum',
          },
        ],
      },
      format: {
        title: {
          enabled: true,
          text: 'Charts Downloads',
        },
      },
    },
    'comparison-grid': {
      type: 'grid',
      dataMapping: {
        cols: [
          {
            id: 'daily-downloads.product',
          },
          {
            id: 'daily-downloads.downloads',
            aggregation: 'sum',
          },
        ],
      },
      format: {},
    },
  },
  widgetLayout: {
    'comparison-header': {
      xTrack: 0,
      yTrack: 0,
      xSpan: 13,
      ySpan: 6,
    },
    'comparison-date-filter': {
      xTrack: 13,
      yTrack: 0,
      xSpan: 11,
      ySpan: 6,
    },
    'comparison-line-chart': {
      xTrack: 0,
      yTrack: 14,
      xSpan: 17,
      ySpan: 24,
    },
    'comparison-donut': {
      xTrack: 17,
      yTrack: 6,
      xSpan: 7,
      ySpan: 32,
    },
    'kpi-grid': {
      xTrack: 0,
      yTrack: 6,
      xSpan: 9,
      ySpan: 8,
    },
    'kpi-charts': {
      xTrack: 9,
      yTrack: 6,
      xSpan: 8,
      ySpan: 8,
    },
    'comparison-grid': {
      xTrack: 0,
      yTrack: 38,
      xSpan: 24,
      ySpan: 7,
    },
  },
  filter: {
    page: [],
    widget: {
      // Widget-level filters restrict each KPI to its respective product,
      // so both can share the same data mapping but display different totals.
      'kpi-grid': [
        {
          field: {
            id: 'daily-downloads.product',
          },
          view: {
            expanded: true,
          },
          model: {
            operator: 'contains',
            value: 'Grid',
          },
        },
      ],
      'kpi-charts': [
        {
          field: {
            id: 'daily-downloads.product',
          },
          view: {
            expanded: true,
          },
          model: {
            operator: 'contains',
            value: 'Charts',
          },
        },
      ],
    },
  },
}

// ─── Report ──────────────────────────────────────────────────────────────────

const INITIAL_REPORT_PAGES: Array<AgPageState> = [
  overviewPage,
  productComparisonPage,
]

export const INITIAL_REPORT_PAGE_NAMES: Record<string, string> = {
  overview: 'Overview',
  product_comparison: 'Product Comparison',
}

export const INITIAL_REPORT_PAGE_IDS: ReadonlyArray<string> =
  INITIAL_REPORT_PAGES.map((p) => p.id)

export const INITIAL_REPORT_STATE: AgReportState = {
  selectedPageId: 'overview',
  pages: INITIAL_REPORT_PAGES,
  version: '1.0.0',
  panels: { filters: { collapsed: true } },
}
