# Dr Arvind Pratap Singh - Portfolio (Next.js)

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Build for production
```bash
npm run build
npm start
```

## Edit content
All text lives in `data/data.js` (profile, theses, research areas, experience).
Replace the sample thesis entries with your real ones.

## Deploy
Push to GitHub and import the repo on https://vercel.com (free), or run `npm run build` on any Node host.

## Structure
- `app/page.js`: the page (server component)
- `app/components/ThesisList.js`: thesis filter + search (client component)
- `app/components/ThemeToggle.js`: dark mode toggle
- `app/globals.css`: styling
- `data/data.js`: your content
