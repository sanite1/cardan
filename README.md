# Cardan Engineering — Website (Frontend)

Marketing website and content **admin dashboard** for **Cardan Engineering
Limited**, an indigenous Nigerian electrical & mechanical engineering firm
(cardaneng.com). This is a modern rebuild of the company's legacy site.

- **Stack:** React 19 · Vite 7 · TypeScript · Tailwind CSS v4 · React Router v7 ·
  Framer Motion · lucide-react
- **Companion backend:** [`cardaneng-backend`](../cardaneng-backend) —
  Express + MongoDB API (separate repo). The admin currently runs on an
  in-browser mock; wiring it to that API is the next step (see Roadmap).

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
```

## Two surfaces

The app is split by path in `src/App.tsx` (the seam for future `admin.*`
subdomain routing):

| Surface | Path | What it is |
| --- | --- | --- |
| **Platform** | `/` | The public marketing site (Home, About, Services, Projects, Products, Contact) |
| **Admin** | `/admin` | Login-gated dashboard to manage Projects, Products & News |

Admin demo login: **`admin` / `cardan2026`**.

## Structure

```
src/
├── App.tsx                 # surface routing (platform vs admin)
├── components/
│   ├── shared/             # cross-surface (PageMeta, ChatWidget, CountUp, TiltCard…)
│   └── ui/                 # primitives (button, badge)
├── data/content.ts         # site copy + image references (scraped from the legacy site)
├── lib/
│   └── content/            # admin data layer — async Repo<T> over localStorage (the MOCK)
└── modules/
    ├── platform/           # public site (components, layouts, pages, routes)
    └── admin/              # dashboard (auth, layout, pages, CRUD forms, routes)
```

## Design system

The site follows a **classic, elegant, sophisticated** direction, enforced
centrally in `src/index.css`:

- **Square corners everywhere** — one global rule zeroes all border-radius.
- **Serif display headings** (Playfair Display) + **Inter** for body/UI.
- **Muted steel-blue accent** on a navy/steel palette (tokens named
  `electric-*` for historical reasons; values are steel-blue).
- Editorial section labels, generous whitespace, hairline rules.

To change these, edit the documented blocks in `src/index.css` (radius, fonts)
and the `--color-electric-*` tokens (accent).

## Admin & data — how it works today

Everything the admin reads/writes goes through an **async `Repo<T>` interface**
(`src/lib/content/types.ts`). Two implementations satisfy it:

- `localStore.ts` — the **mock** (localStorage, seeded from `data/content.ts`).
- `api.ts` — the **real client** (fetch → `cardaneng-backend`), plus JWT login
  and Cloudinary image upload.

`store.ts` picks between them: **set `VITE_API_URL`** (see `.env.example`) to use
the live API, leave it empty to use the mock. No UI code changes either way.

The public **Projects**, **Products** and **News** pages read from this same
layer (via the `useContent` hooks), so content managed in the admin shows on the
live site. Static `data/content.ts` is still used for non-managed content
(services copy, stats, clients, hero).

## Roadmap — what we are building next

1. **Wire the admin to the live backend — done.** `lib/content/api.ts`
   implements the repos, JWT login and Cloudinary upload against
   `cardaneng-backend`. Activate by setting `VITE_API_URL` and running the
   backend. (Then run the backend's `npm run seed` to populate the database.)
2. **Make the public site dynamic — done.** The public Projects, Products and
   News pages load from the data layer (`useContent` hooks) with loading/empty
   states; a public News list + article page and nav link were added.
3. **Real contact form — done.** In API mode the form POSTs to the backend
   (`/api/contact`), which emails the company and sends the visitor a
   confirmation; it falls back to a `mailto:` handoff in mock mode.
4. **Image uploads — done (Cloudinary).** The admin uploads via the backend's
   `/api/uploads` in API mode; base64 inline in mock mode.
5. **Deploy.** Build the static frontend and host it (cPanel static, or
   Vercel/Netlify), pointed at the deployed API URL.
6. **Optional polish.** Code-split the admin surface to shrink the public bundle;
   add an admin "Messages" view for stored contact enquiries.

## Notes

- Strict TypeScript: unused imports/vars fail the build.
- SEO is handled per-page via `components/shared/PageMeta` (titles, descriptions,
  canonicals) plus `index.html` JSON-LD, `public/robots.txt`, `public/sitemap.xml`.
- A floating FAQ chat widget (pre-answered questions + WhatsApp/Call handoff)
  ships on every public page.
