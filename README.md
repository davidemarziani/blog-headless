# Headless Blog — React + WordPress

A React single-page app that uses **WordPress as a headless CMS**: posts are fetched from the WordPress REST API and rendered on the client with React Router.

## Features

- Post list fetched from the WordPress REST API (`/wp-json/wp/v2/posts`)
- Single post page resolved by slug (`/blog/:slug`)
- Client-side routing with React Router
- Loading and error states
- Configurable API endpoint via environment variable
- Ready for Netlify deploy (SPA redirects in `public/_redirects`)

## Tech stack

- React 19
- React Router
- Vite
- WordPress REST API
- ESLint

## Getting started

```bash
npm install
npm run dev
```

The app reads posts from `https://goonitalia.it/wp-json/wp/v2` by default.
To use another WordPress site, copy `.env.example` to `.env.local` and change `VITE_WP_API_URL`.

## Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server             |
| `npm run build`   | Build for production in `dist/`  |
| `npm run preview` | Preview the production build     |
| `npm run lint`    | Run ESLint                       |

## Project structure

```
src/
├── api/wordpress.js      # REST API calls
├── components/           # Header, PostCard
├── pages/                # Home, Blog, PostDetail
├── App.jsx               # Routes
└── main.jsx              # Entry point
```

## Notes

Post titles, excerpts and content are rendered as HTML coming from WordPress, so the source site is treated as trusted.
