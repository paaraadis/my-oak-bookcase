# My Oak Bookcase

A wooden bookcase app for tracking a book collection: first editions vs. placeholder copies, ISBN scanning, and your own added books. Everything is saved in your browser (localStorage). Use Settings → Backup to export your shelves.

## Run locally
```sh
npm install
npm run dev
```

## Deploy (GitHub Pages)
Push to `main`. In the repo go to Settings → Pages and set Source to **GitHub Actions**. The site appears at `https://<your-username>.github.io/oak-and-ink-library/`.
If you rename the repo, update `base` in `vite.config.ts` (or set the `BASE_PATH` env var in the workflow).

Note: browser storage is tied to the site address, so use Backup / Restore when the address changes.
