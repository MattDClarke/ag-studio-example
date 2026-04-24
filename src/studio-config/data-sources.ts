import type {
  AgDataSourcesDefinition,
  AgExpressionFieldDefinition,
} from 'ag-studio'
import type { NpmDownloadData } from '~/server/npm-downloads'
import { PRODUCTS } from '~/server/npm-downloads'

// Calculate total downloads for each product by summing the downloads for all packages that belong to that product.
// We also create a row-level expression for each product to filter the daily downloads data source by that product, which is used as the input for the total downloads expression.
const expressions: Array<AgExpressionFieldDefinition> = PRODUCTS.flatMap(
  (product) => {
    const slug = product.toLowerCase().replace(/\s+/g, '-')
    return [
      {
        id: `${slug}-product-row`,
        name: `${product} (row)`,
        isMeasure: false,
        format: 'integerFormat',
        hide: true,
        expression: {
          operator: 'if',
          inputs: [
            {
              operator: 'equals',
              inputs: [
                { id: 'daily-downloads.product' },
                { type: 'string', value: product },
              ],
            },
            { id: 'daily-downloads.downloads' },
            { type: 'number', value: 0 },
          ],
        },
      },
      {
        id: `${slug}-downloads`,
        name: `${product} Downloads`,
        isMeasure: true,
        format: 'integerFormat',
        expression: {
          id: `${slug}-product-row`,
          aggregation: 'sum',
        },
      },
    ]
  },
)

// Define the data sources for the dashboard, including the fields and relationships between the daily downloads and package summary data.
// The expressions defined above are included in the data sources definition so they can be used in the dashboard components.
export function buildDataSources(
  data: NpmDownloadData,
): AgDataSourcesDefinition {
  return {
    sources: [
      {
        id: 'daily-downloads',
        name: 'Daily Downloads',
        data: data.dailyDownloads,
        fields: [
          {
            id: 'date',
            name: 'Date',
            format: 'dateFormat',
          },
          { id: 'package', name: 'Package', format: 'textFormat' },
          { id: 'downloads', name: 'Downloads', format: 'integerFormat' },
          { id: 'product', name: 'Product', format: 'textFormat' },
          { id: 'type', name: 'Type', format: 'textFormat' },
        ],
      },
      {
        id: 'package-summary',
        name: 'Package Summary',
        data: data.packageSummaries,
        fields: [
          { id: 'package', name: 'Package', format: 'textFormat' },
          {
            id: 'totalDownloads',
            name: 'Total Downloads',
            format: 'integerFormat',
          },
          { id: 'avgDaily', name: 'Avg Daily', format: 'integerFormat' },
          { id: 'maxDaily', name: 'Max Daily', format: 'integerFormat' },
          { id: 'minDaily', name: 'Min Daily', format: 'integerFormat' },
          { id: 'product', name: 'Product', format: 'textFormat' },
          { id: 'type', name: 'Type', format: 'textFormat' },
        ],
      },
    ],
    relationships: [
      {
        id: 'daily-to-summary',
        source: { tableId: 'daily-downloads', fieldId: 'package' },
        target: { tableId: 'package-summary', fieldId: 'package' },
        type: 'many-to-one',
      },
    ],
    expressions,
  }
}
