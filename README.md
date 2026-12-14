# Sri Agathiya Siva Nadi — website

```
nadi/
├── frontend/   React + Vite single-page site (deploy to Vercel)
├── backend/    Express + MongoDB API for the contact form (deploy to Render)
└── package.json   Workspace helper scripts
```

The whole site (home page, all inner pages, gallery, videos, contact) lives in the frontend and works
on its own. The backend only stores messages sent from the two contact forms.

## Run locally

```bash
npm run install:all                      # installs both apps
cp backend/.env.example backend/.env     # then put your MONGODB_URI in it
npm run dev:backend                      # http://localhost:5000
npm run dev:frontend                     # http://localhost:5173  (proxies /api to the backend)
```

## Deploy the backend → Render

1. Create a free **MongoDB Atlas** cluster → *Database Access*: add a user → *Network Access*: allow `0.0.0.0/0`
   (Render's free tier has no fixed IP) → copy the connection string.
2. In Render: **New → Web Service**, select this repo, and set *Root Directory* to `backend`, *Build*
   to `npm install`, *Start* to `npm start`, and *Health Check Path* to `/api/health`.
3. Set environment variables:
   | Variable | Value |
   |---|---|
   | `MONGODB_URI` | your Atlas connection string (include the db name, e.g. `/nadi`) |
   | `CORS_ORIGINS` | your Vercel URL(s), comma-separated, no trailing slash |
   | `ADMIN_KEY` | optional secret to read messages |
4. Open `https://<service>.onrender.com/api/health` — it should show `"db":"connected"`.

> Free Render services sleep after ~15 min idle; the first form submit after that can take up to a minute.
> The form shows a "waking up the server" note while it waits.

## Deploy the frontend → Vercel

1. **Add New → Project**, import the repo, set **Root Directory = `frontend`** (Vite is auto-detected).
2. Add the environment variable `VITE_API_URL = https://<service>.onrender.com`.
3. Deploy. Configure a rewrite from `/(.*)` to `/index.html` in the Vercel project settings so
   deep links such as `/gallery` work on refresh. Optionally configure static asset cache headers there too.

Then add the final Vercel/custom domain to `CORS_ORIGINS` on Render (and redeploy the backend if you change it).
Set `ALLOW_VERCEL_PREVIEWS=true` if you also want Vercel preview URLs to be able to post messages.

## Reading the messages

```bash
curl https://<service>.onrender.com/api/admin/messages -H "x-admin-key: <ADMIN_KEY>"
# ?page=2&limit=50&unread=true ; PATCH /api/admin/messages/:id/read ; DELETE /api/admin/messages/:id
```
Or browse the `messages` collection in MongoDB Atlas.

## API

| Method | Path | Notes |
|---|---|---|
| GET | `/api/health` | status + DB state |
| POST | `/api/contact` | `{ name, email?, phone?, message, source }` — needs an email or a phone; rate-limited (8 / 15 min / IP) |
| GET/PATCH/DELETE | `/api/admin/messages…` | require `x-admin-key`; disabled when `ADMIN_KEY` is empty |
