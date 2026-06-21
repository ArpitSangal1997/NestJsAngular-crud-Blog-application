# Free Hosting Guide — StoryHub Blog App

Deploy the full stack for **$0/month** using these free tiers:

| Service | Hosts | Free tier |
|---------|-------|-----------|
| **MongoDB Atlas** | Database | 512 MB storage |
| **Render** | NestJS API | 750 hrs/month |
| **Netlify** | Angular frontend | 100 GB bandwidth |

---

## Step 1: MongoDB Atlas (Database)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free account
2. Create a **Free M0** cluster
3. Under **Database Access** → Add user with password
4. Under **Network Access** → Add IP `0.0.0.0/0` (allow all — required for Render)
5. Click **Connect** → **Drivers** → copy the connection string:
   ```
   mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/storyhub?retryWrites=true&w=majority
   ```

---

## Step 2: Deploy Backend on Render

1. Push this repo to GitHub (already at `ArpitSangal1997/NestJsAngular-crud-Blog-application`)
2. Go to [render.com](https://render.com) → Sign up with GitHub
3. Click **New +** → **Blueprint** → connect your repo
4. Render reads `render.yaml` automatically
5. Set these environment variables when prompted:
   - `MONGODB_URI` = your Atlas connection string
   - `CORS_ORIGIN` = `https://YOUR-NETLIFY-SITE.netlify.app` (set after Step 3)
6. Deploy — your API will be at `https://storyhub-api.onrender.com`

**Verify:** open `https://storyhub-api.onrender.com/api/v1/health`

---

## Step 3: Deploy Frontend on Netlify

1. Go to [netlify.com](https://netlify.com) → Sign up with GitHub
2. **Add new site** → **Import from Git** → select your repo
3. Build settings (auto-detected from `netlify.toml`):
   - Base directory: `frontend`
   - Build command: `node ../scripts/set-api-url.js && npm install && npm run build:prod`
   - Publish directory: `frontend/dist/nestangularcrud-frontend`
4. Add environment variable:
   - `API_URL` = `https://storyhub-api.onrender.com/api/v1`
5. Deploy — your site will be at `https://random-name.netlify.app`

---

## Step 4: Connect Frontend ↔ Backend

1. Copy your Netlify URL (e.g. `https://storyhub-blog.netlify.app`)
2. In **Render dashboard** → your API service → **Environment**:
   - Update `CORS_ORIGIN` to your Netlify URL
3. Redeploy the backend (Render → Manual Deploy)

---

## Step 5: Test Live App

1. Open your Netlify URL
2. Click **Sign in** → **Create one free** to register
3. Write a blog post, add comments, like posts
4. Click **API Docs** — Swagger opens at `https://storyhub-api.onrender.com/api/docs`

---

## Alternative: Deploy Frontend on Vercel

Connect the GitHub repo at [vercel.com](https://vercel.com) with:
- Root directory: `frontend`
- Build command: `node ../scripts/set-api-url.js && npm run build:prod`
- Output: `dist/nestangularcrud-frontend`
- Env: `API_URL=https://storyhub-api.onrender.com/api/v1`

---

## Local Development

```powershell
# Terminal 1 — Backend
cd backend
npm run start:dev

# Terminal 2 — Frontend
cd frontend
npm start
```

Open http://localhost:4200

---

## Notes

- **Render free tier** spins down after 15 min idle — first request may take ~30s to wake up
- **MongoDB Atlas free** pauses after 60 days inactive — log in to keep it alive
- Never commit `.env` files with real secrets
- Change `JWT_SECRET` in production (Render auto-generates one via `render.yaml`)
