# AG Studio + TanStack Start Demo (Simplified)

A minimal demo showing [AG Studio](https://www.ag-grid.com/studio/react?utm_source=tanstack-start&utm_medium=demo&utm_campaign=start-ag-studio-demo) — an embedded analytics library by [AG Grid](https://www.ag-grid.com?utm_source=tanstack-start&utm_medium=demo&utm_campaign=start-ag-studio-demo) — running inside [TanStack Start](https://tanstack.com/start?utm_source=tanstack-start&utm_medium=demo&utm_campaign=start-ag-studio-demo).

The app fetches NPM download data for [AG Grid](https://www.ag-grid.com?utm_source=tanstack-start&utm_medium=demo&utm_campaign=start-ag-studio-demo) and [AG Charts](https://www.ag-grid.com/charts?utm_source=tanstack-start&utm_medium=demo&utm_campaign=start-ag-studio-demo) packages on the server, hands it to AG Studio as two related data sources, and renders two pages showcasing the most useful Studio features.

## What it shows

- **Server-side data loading** via a TanStack Start server function
- **Two data sources** (`Daily Downloads` and `Package Summary`) joined by a many-to-one relationship
- **Multiple widget types** — Charts, data grids, KPIs, text and filters.
- **Cross-filtering** when selecting chart items
- **Sidebar navigation** that drives AG Studio's `selectedPageId`
- **View / Edit modes** — flip between read-only dashboards and the drag-and-drop builder
- **Light / Dark theming** via the [AG Studio theming API](https://www.ag-grid.com/studio/react/theming?utm_source=tanstack-start&utm_medium=demo&utm_campaign=start-ag-studio-demo)
- **Create / Delete pages** at runtime through the [AG Studio API](https://www.ag-grid.com/studio/react/api-reference?utm_source=tanstack-start&utm_medium=demo&utm_campaign=start-ag-studio-demo)

## Getting Started

Install dependencies:

```sh
pnpm install
```

Start the development server:

```sh
pnpm dev
```

### Build

Build for production:

```sh
pnpm build
```

### Start a new project based on this example

To start a new project based on this example, run:

```sh
npx gitpick TanStack/router/tree/main/examples/react/start-ag-studio start-ag-studio
```

## Project layout

```
src/
  router.tsx                   TanStack Router setup
  routes/
    __root.tsx                 HTML shell
    index.tsx                  The whole app — sidebar + AG Studio
  components/
    Sidebar.tsx                Page navigation
    AppHeader.tsx              Page title, view/edit, dark mode
    CreatePageDialog.tsx       New page modal
  studio-config/
    data-sources.ts            AG Studio data sources and relationships
    initial-report-state.ts    Pre-built pages
    theme.ts                   Light + dark themes
  server/
    npm-downloads.ts           Server function + NPM types + tracked package list
  styles/
    app.css                    All app styles (plain CSS)
```