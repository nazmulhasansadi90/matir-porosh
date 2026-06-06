# Deploying Matir Porosh to Vercel

This monorepo deploys as **two separate Vercel projects** that share one Git repository:

| Project           | Root Directory | Type                      | URL example                           |
| ----------------- | -------------- | ------------------------- | ------------------------------------- |
| Frontend (Vite)   | `client`       | Static site               | `https://matir-porosh.vercel.app`     |
| Backend (Express) | `server`       | Node serverless functions | `https://matir-porosh-api.vercel.app` |

---

## 1 — Prerequisites

- A **MongoDB Atlas** cluster (free M0 tier is enough). Allow access from `0.0.0.0/0` (Vercel IPs are dynamic).
- A long random `JWT_SECRET`. Generate one with:
  ```bash
  node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
  ```
- A GitHub/GitLab/Bitbucket remote for this repo.

---

## 2 — Deploy the Backend first

1. Push the repo to GitHub.
2. On Vercel → **New Project** → import the repo.
3. **Root Directory** → set to `server`.
4. Framework Preset → **Other** (Vercel will auto-detect the `vercel.json`).
5. Add Environment Variables (Project → Settings → Environment Variables):
   | Key | Value |
   | ------------- | ------------------------------------------------------------------------- |
   | `MONGO_URI` | `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/matir-porosh` |
   | `JWT_SECRET` | _(your generated random string)_ |
   | `NODE_ENV` | `production` |
   | `CLIENT_URL` | _(leave blank for now — fill in after the frontend deploys)_ |
6. Click **Deploy**. Note the resulting URL, e.g. `https://matir-porosh-api.vercel.app`.
7. Visit `https://<your-backend>.vercel.app/api/health` to verify — you should see `{"status":"ok",...}`.
8. _(Optional)_ Seed the database locally once with:
   ```bash
   cd server
   MONGO_URI="<your atlas uri>" npm run seed
   ```

---

## 3 — Deploy the Frontend

1. Vercel → **New Project** → import the same repo.
2. **Root Directory** → set to `client`.
3. Framework Preset → **Vite** (auto-detected).
4. Update [client/.env.production](client/.env.production) — replace the placeholder:

   ```
   VITE_API_URL=https://<your-backend>.vercel.app/api
   ```

   Commit and push.

   _Or_ override the same key in Vercel → Project → Settings → Environment Variables. Vercel env vars take precedence over `.env.production`.

5. Click **Deploy**.

---

## 4 — Wire CORS

After the frontend is live:

1. Open the **backend** Vercel project → Settings → Environment Variables.
2. Set `CLIENT_URL` to your frontend URL (comma-separated if you have a custom domain too):
   ```
   CLIENT_URL=https://matir-porosh.vercel.app,https://matirporosh.com
   ```
3. **Redeploy** the backend (Deployments → ⋯ → Redeploy) so the new env var is picked up.

---

## 5 — Files added for Vercel

| File                                                             | Purpose                                                        |
| ---------------------------------------------------------------- | -------------------------------------------------------------- |
| [server/api/index.ts](server/api/index.ts)                       | Serverless entry — wraps the Express app                       |
| [server/vercel.json](server/vercel.json)                         | Routes all incoming requests to `api/index.ts`                 |
| [server/.env.production.example](server/.env.production.example) | Template documenting required production env vars              |
| [client/vercel.json](client/vercel.json)                         | SPA rewrites so React Router routes work + asset cache headers |
| [client/.env.production](client/.env.production)                 | Production API base URL baked into the Vite bundle             |

## 6 — Code changes you should know about

- [server/src/index.ts](server/src/index.ts) now **only calls `app.listen` when `process.env.VERCEL` is unset** (local dev). On Vercel it just exports the Express app.
- [server/src/config/db.ts](server/src/config/db.ts) **caches the Mongoose connection** on `global` so warm serverless invocations reuse the existing connection instead of reconnecting on every request.
- CORS now reads `CLIENT_URL` (comma-separated) and always allows `localhost:5173` / `localhost:3000` for local dev.

---

## 7 — Local development is unchanged

```bash
# Terminal 1
cd server && npm run dev      # http://localhost:5000

# Terminal 2
cd client && npm run dev      # http://localhost:5173
```
