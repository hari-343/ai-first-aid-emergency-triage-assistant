# 🚀 Deployment Guide

This guide covers deploying the **AI First Aid & Emergency Triage Assistant**
to production using:

- **Frontend** → Vercel
- **Backend** → Render
- **Database** → MongoDB Atlas

---

## 1. Prerequisites

- A [GitHub](https://github.com) account with this project pushed to a repository
- A [Vercel](https://vercel.com) account
- A [Render](https://render.com) account
- A [MongoDB Atlas](https://cloud.mongodb.com) cluster already set up (see INSTALLATION.md)
- Your Google Gemini API key

---

## 2. Push Your Code to GitHub

```bash
cd ai-first-aid-assistant
git init
git add .
git commit -m "Initial commit - AI First Aid & Emergency Triage Assistant"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## 3. Deploy the Backend to Render

1. Log in to [Render](https://render.com)
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Configure the service:
   - **Name:** `ai-first-aid-server`
   - **Root Directory:** `server`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free (or paid for production use)
5. Add Environment Variables (under **Environment** tab):

   | Key                  | Value                                              |
   |----------------------|-----------------------------------------------------|
   | `MONGO_URI`          | Your MongoDB Atlas connection string                |
   | `JWT_SECRET`         | A long, random secret string                        |
   | `JWT_EXPIRE`         | `7d`                                                  |
   | `GEMINI_API_KEY`     | Your Google Gemini API key                          |
   | `GEMINI_TEXT_MODEL`  | `gemini-1.5-flash`                                   |
   | `GEMINI_VISION_MODEL`| `gemini-1.5-flash`                                   |
   | `CLIENT_URL`         | Your Vercel frontend URL (add after step 4)         |
   | `NODE_ENV`           | `production`                                         |
   | `PORT`               | `10000` (Render sets this automatically, but you can leave default) |

6. Click **Create Web Service**
7. Wait for the build & deploy to finish. Note your backend URL, e.g.:
   `https://ai-first-aid-server.onrender.com`
8. Test it by visiting `https://ai-first-aid-server.onrender.com/api/health`

> ⚠️ **Note:** Render's free tier spins down after inactivity, so the first
> request after idling may take 30–60 seconds to respond.

> ⚠️ **Persistent uploads:** Render's free tier filesystem is ephemeral — 
> uploaded images may be lost on redeploy/restart. For production, consider
> using a persistent disk (Render paid plans) or migrating image storage to
> a cloud service like Cloudinary or AWS S3.

---

## 4. Deploy the Frontend to Vercel

1. Log in to [Vercel](https://vercel.com)
2. Click **Add New** → **Project**
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset:** Vite
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Add Environment Variable:

   | Key             | Value                                              |
   |------------------|-----------------------------------------------------|
   | `VITE_API_URL`  | `https://ai-first-aid-server.onrender.com/api`      |

6. Click **Deploy**
7. Once deployed, note your frontend URL, e.g.: `https://ai-first-aid-assistant.vercel.app`

---

## 5. Connect Frontend & Backend (Update CORS)

Go back to your **Render** backend service → Environment tab, and update:

```
CLIENT_URL=https://ai-first-aid-assistant.vercel.app
```

Then trigger a redeploy on Render so the CORS configuration picks up the change.

---

## 6. Verify MongoDB Atlas Network Access

1. In MongoDB Atlas → **Network Access**
2. Ensure `0.0.0.0/0` is whitelisted (or add Render's static outbound IPs if
   using a paid Render plan with static IPs, for tighter security)

---

## 7. Final Checklist

- [ ] Backend health check responds at `/api/health`
- [ ] Frontend loads at your Vercel URL
- [ ] Signup/Login works end-to-end
- [ ] Symptom analysis returns AI results
- [ ] Image upload + analysis works
- [ ] PDF report download works
- [ ] History page loads and displays reports
- [ ] Hospital finder requests location permission and returns results
- [ ] CORS is correctly configured (no console errors)

---

## 8. Custom Domain (Optional)

- **Vercel:** Project Settings → Domains → Add your custom domain
- **Render:** Settings → Custom Domain → Add your custom domain (requires DNS configuration)

---

## 9. Production Recommendations

- Use a strong, randomly generated `JWT_SECRET` (32+ characters)
- Set `NODE_ENV=production` on the backend
- Enable MongoDB Atlas backups
- Monitor Gemini API usage/quota in Google AI Studio
- Consider adding rate limiting (e.g. `express-rate-limit`) to prevent abuse
- Migrate image uploads to cloud storage (Cloudinary/S3) for persistence across deploys
- Set up uptime monitoring (e.g. UptimeRobot) to ping `/api/health` and reduce Render cold starts

---

🎉 Your AI First Aid & Emergency Triage Assistant is now live in production!
