# Pranay Kumar Akuthota · AI Engineer portfolio

A standalone portfolio built on the MERN stack:

- **MongoDB**: optional storage for contact messages (MongoDB Atlas in production)
- **Express.js** on **Node.js**: the API (contact form, validation, delivery)
- **React** with **TypeScript** and **Vite**: the site

This project is separate from the existing portfolio at https://portfolio-khaki-two-69.vercel.app/ and does not modify it.

## Structure

```
client/   React + TypeScript site (Vite, React Router, SCSS modules)
server/   Express API (validation, mail delivery, optional MongoDB storage)
```

Content lives in `client/src/core/` (`content.ts` and `data/`). Asset paths and availability flags live in `client/src/core/site.config.ts` and `client/src/core/availability.ts`.

## Local development

Requirements: Node.js 20 or newer.

```bash
# Terminal 1: API on http://localhost:5000
cd server
cp .env.example .env        # fill in values later
npm install
npm start

# Terminal 2: site on http://localhost:4200 (/api is proxied to :5000)
cd client
npm install
npm run dev
```

Checks:

```bash
cd client && npm run build   # type check and production build
cd client && npm run verify  # CSS module references and route/navigation checks
cd server && npm test        # API validation tests
```

`npm run verify` server-renders every route and confirms that navigation targets, section ids and detail pages resolve. It does not replace a visual review in a browser.

## Adding assets

Place files in `client/public/assets/` using the paths in `client/src/core/site.config.ts`:

| File | Path |
| --- | --- |
| Portrait | `assets/images/pranay-profile.jpg` |
| AI resume | `assets/documents/resume-ai.pdf` |
| General resume | `assets/documents/resume-general.pdf` |
| Research paper 1 | `assets/documents/research/signal-to-safety.pdf` |
| Research paper 2 | `assets/documents/research/hybrid-mes-knapsack.pdf` |

Then set the matching flag in `client/src/core/availability.ts` (`resume` or `researchPdfs`) to `true`. Until a flag is set, its download buttons are hidden, so no broken links reach visitors. If the portrait is missing, the About section shows a monogram.

## Contact form

The form reports success only when the server confirms delivery. Without a configured provider, it shows "isn't set up yet" and asks visitors to email directly.

Configure **one** mail transport in `server/.env` (or Vercel project settings):

- **Resend:** `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (a sender on a domain verified with Resend)
- **SMTP (Gmail example):** `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER` and `CONTACT_FROM_EMAIL` set to the Gmail address, `SMTP_PASS` set to a Google app password (requires two-step verification), and `CONTACT_TO_EMAIL` set to the address that should receive messages
- **SMTP (other providers):** `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, plus `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`

To check the database connection before deploying (run from `server/`, and set the value on the command line rather than in a file you commit):

```bash
MONGODB_URI="mongodb+srv://USER:PASSWORD@HOST/DATABASE?retryWrites=true&w=majority" npm run check-db
```

The check reports the host and database name without printing the password. Two common mistakes it catches: stray `<` or `>` characters, and a URI with no database name (data would then be stored in a database called `test`). URL-encode special characters in the password, for example `@` becomes `%40`.

Optionally set `MONGODB_URI` to store each submission with its status (`pending`, `sent` or `failed`). If the database is unreachable, the message is still delivered and a warning is logged. Storage never reports success on its own.

Secrets belong in environment variables only. Never place them in `client/`, since browser code is public.

## Deployment on Vercel (two projects)

1. **API.** Import the repository, set Root Directory to `server`, and add the environment variables above. Deploy and note the URL. Routes are served from `server/api/index.js` through `server/vercel.json`.
2. **Site.** Import the repository again, set Root Directory to `client`. In `client/vercel.json`, replace `YOUR-API-PROJECT.vercel.app` with the API URL. Deploy. Requests to `/api/*` go to the API, and every other path returns `index.html`, so client routes work on refresh.

Status: not deployed or tested on Vercel from the development environment. After the first deploy, check `https://<api-url>/api/health`.

## Troubleshooting

- **Contact form says "isn't set up yet":** no mail transport is configured. Set `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and either `RESEND_API_KEY` or `SMTP_HOST`.
- **`/api/*` returns 404 locally:** start the API on port 5000 before opening the site.
- **Page loads but styles look plain:** check network access to Google Fonts. The fonts load at runtime from the stylesheet link.
- **Rate limit reached:** the limit is 5 messages per 15 minutes per serverless instance. Use a shared store if abuse becomes a problem.
- **Contact messages not stored:** check `MONGODB_URI` and the API log for `[db]` messages. Delivery still works without storage.
