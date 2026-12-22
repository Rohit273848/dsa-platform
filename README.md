# DSA Atlas — DSA learning dashboard

This is a public, no-login React application seeded from `Last_DSA_Sheet.xlsx`.

## Included
- 506 question records imported from the `Last DSA Sheet` worksheet.
- 17 original categories and 61 original sub-patterns.
- Topic and pattern exploration.
- Search, difficulty/status filters, must-do filter and sorting.
- Progress status and bookmarks saved in the current browser using LocalStorage.
- Light/dark theme.
- Responsive dashboard and question details panel.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Deploy
Import this project into GitHub and connect the repository to Vercel. Use the default Vite settings:
- Build command: `npm run build`
- Output directory: `dist`

No backend or environment variables are required for this first version.

## Data source and preservation
`src/data/questions.json` contains all 506 rows from the workbook's `Last DSA Sheet` worksheet. The original fields are preserved as:
- `id` (No.)
- `category`
- `pattern`
- `title`
- `difficulty`
- `priority`
- `source`
- `initialStatus`
- `originalNote` (the workbook's long final column)

The workbook's Summary and Notes worksheets are not imported as question rows.

## Important limitations of this starter
- Progress and bookmarks are device/browser-specific because there is no login or backend.
- The weekly chart is illustrative, not a historical activity log.
- The workbook does not provide problem URLs, so the app does not invent external links.
- Existing repeated titles are retained as separate source records; they are not silently deduplicated.
- The app displays up to 200 filtered rows at a time for a lightweight first iteration.
- The original `Basic` difficulty is retained separately from `Easy`.

## Next recommended development steps
1. Review the imported question data in the UI.
2. Add optional problem URLs and solutions through a controlled data update.
3. Add a proper activity log and export/import of browser progress.
4. Add server-side storage only if cross-device progress or user accounts become requirements.
