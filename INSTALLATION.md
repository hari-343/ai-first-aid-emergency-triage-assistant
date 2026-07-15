# 🛠️ Installation Guide

This guide walks you through setting up the **AI First Aid & Emergency Triage
Assistant** on your local machine for development.

---

## 1. Prerequisites

Make sure you have the following installed:

- **Node.js** v18 or higher — [Download](https://nodejs.org/)
- **npm** v9 or higher (comes with Node.js)
- **MongoDB Atlas** account (free tier works) — [Sign up](https://www.mongodb.com/cloud/atlas/register)
- **Google Gemini API key** — [Get one from Google AI Studio](https://aistudio.google.com/app/apikey)
- **Git** (optional, for cloning/version control)

---

## 2. Project Structure

After extraction, you should have:

```
ai-first-aid-assistant/
├── client/     (React frontend)
├── server/     (Express backend)
└── package.json
```

---

## 3. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` folder (copy from `.env.example`):

```bash
cp .env.example .env
```

Fill in your `.env` file:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/aifirstaid?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_TEXT_MODEL=gemini-1.5-flash
GEMINI_VISION_MODEL=gemini-1.5-flash
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

The API should now be running at **http://localhost:5000**. Visit
`http://localhost:5000/api/health` in your browser to confirm it's working.

---

## 4. Frontend Setup

Open a **new terminal window/tab**:

```bash
cd client
npm install
```

Create a `.env` file in the `client/` folder:

```bash
cp .env.example .env
```

Fill in your `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:

```bash
npm run dev
```

The app should now be running at **http://localhost:5173**.

---

## 5. Running Both Together (Optional)

From the **root** folder, you can install a helper script to run both servers
concurrently:

```bash
npm install
npm run install:all
npm run dev
```

This uses `concurrently` to start both the backend (port 5000) and frontend
(port 5173) with a single command.

---

## 6. Getting a Google Gemini API Key

1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key and paste it into `server/.env` as `GEMINI_API_KEY`

---

## 7. Getting a MongoDB Atlas Connection String

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com) and create a free cluster
2. Click **Database Access** → create a database user with a username/password
3. Click **Network Access** → add `0.0.0.0/0` (allow access from anywhere) for development
4. Click **Connect** → **Connect your application** → copy the connection string
5. Replace `<username>`, `<password>`, and add your database name (e.g. `aifirstaid`)
6. Paste it into `server/.env` as `MONGO_URI`

---

## 8. Verifying Everything Works

1. Open **http://localhost:5173**
2. Click **Sign Up** and create a test account
3. Go to **Symptom Check**, describe a symptom, and submit
4. You should receive an AI-generated triage result within a few seconds
5. Try uploading a wound/skin image for image-based analysis
6. Download the PDF report from the result page
7. Check **History** to see your saved report

---

## 9. Common Issues & Troubleshooting

| Issue                                   | Solution                                                                 |
|------------------------------------------|---------------------------------------------------------------------------|
| `MongoServerError: bad auth`             | Double-check username/password in `MONGO_URI`, no special characters unescaped |
| CORS errors in browser console           | Make sure `CLIENT_URL` in `server/.env` matches your frontend URL         |
| "AI service configuration error"         | Verify `GEMINI_API_KEY` is correct and has not exceeded quota            |
| Images not displaying                    | Ensure `server/uploads/` folder exists and backend is serving `/uploads` |
| 401 Unauthorized on every request        | Token may have expired — log out and log back in                         |
| `npm install` fails                      | Delete `node_modules` and `package-lock.json`, then retry                |

---

You're all set! 🎉 Continue to **[DEPLOYMENT.md](./DEPLOYMENT.md)** when you're
ready to deploy to production.
