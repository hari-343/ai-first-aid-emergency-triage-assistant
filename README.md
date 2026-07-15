# ⛑️ AI First Aid & Emergency Triage Assistant

An AI-powered healthcare web application (MERN stack) that helps users assess
medical emergencies by analyzing symptoms and wound/skin images using **Google
Gemini AI**. The app classifies the situation into an emergency risk level
(Green / Yellow / Red), provides first-aid instructions, and lets users
download a PDF medical report.

> ⚠️ **Disclaimer:** This application provides general, AI-generated,
> educational guidance only. It is **not** a substitute for professional
> medical advice, diagnosis, or treatment. In a life-threatening emergency,
> always call your local emergency number immediately.

---

## ✨ Features

- 🔐 **Authentication** — Signup / Login with JWT, protected routes, secure password hashing (bcryptjs)
- 🩺 **AI Symptom Analysis** — Describe symptoms in plain text, get an instant AI triage assessment
- 📷 **Image-Based Analysis** — Upload a wound/skin photo for Gemini Vision analysis
- 🚦 **Emergency Classification** — Clear Green (low risk) / Yellow (moderate) / Red (emergency) levels
- 🧰 **First Aid Guide** — Step-by-step, AI-generated first-aid instructions
- 📋 **Medical History** — View, filter, and delete past reports
- 🏥 **Nearby Hospitals** — Find hospitals near your location (via OpenStreetMap/Overpass API)
- 🚨 **Emergency Numbers** — Quick-reference table of emergency numbers by country
- 📄 **PDF Medical Reports** — Download a professional PDF summary of any report (via jsPDF)
- 👤 **Profile Management** — Store medical info (allergies, conditions, blood group, emergency contact)
- 📱 **Responsive UI** — Fully responsive, modern Tailwind CSS design with loading & error states

---

## 🏗️ Tech Stack

| Layer      | Technology                                             |
|------------|---------------------------------------------------------|
| Frontend   | React (Vite), Tailwind CSS, Axios, React Router, Context API |
| Backend    | Node.js, Express                                        |
| Database   | MongoDB + Mongoose                                      |
| AI         | Google Gemini API (text + vision)                       |
| Auth       | JWT + bcryptjs                                          |
| File Upload| Multer                                                  |
| PDF Export | jsPDF (client-side)                                     |
| Deployment | Vercel (frontend), Render (backend), MongoDB Atlas (DB) |

---

## 📁 Folder Structure

```
ai-first-aid-assistant/
├── client/                        # React + Vite frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/            # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── EmergencyBadge.jsx
│   │   │   ├── ImageUpload.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Global auth state (Context API)
│   │   ├── pages/                 # Route-level pages
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SymptomForm.jsx
│   │   │   ├── DiagnosisResult.jsx
│   │   │   ├── History.jsx
│   │   │   ├── HospitalFinder.jsx
│   │   │   ├── EmergencyNumbers.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   └── api.js             # Axios instance + API calls
│   │   ├── utils/
│   │   │   └── pdfGenerator.js    # jsPDF report generator
│   │   ├── App.jsx                # Routes definition
│   │   ├── main.jsx                # React entry point
│   │   └── index.css               # Tailwind entry file
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
│
├── server/                        # Node.js + Express backend
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   └── MedicalReport.js
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT protect middleware
│   │   ├── uploadMiddleware.js    # Multer config
│   │   └── errorMiddleware.js     # Global error handler
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── analysisController.js
│   │   ├── reportController.js
│   │   └── profileController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── analysisRoutes.js
│   │   ├── reportRoutes.js
│   │   └── profileRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── geminiService.js       # Gemini AI integration
│   ├── uploads/                   # Uploaded images (gitignored)
│   ├── server.js                  # Express app entry point
│   ├── package.json
│   └── .env.example
│
├── package.json                   # Root convenience scripts
├── .gitignore
├── README.md
├── INSTALLATION.md
└── DEPLOYMENT.md
```

---

## 🚦 Emergency Levels

| Level  | Meaning       | Action                                              |
|--------|---------------|------------------------------------------------------|
| 🟢 Green | Low Risk     | Manageable at home with basic first aid              |
| 🟡 Yellow| Moderate Risk| See a doctor soon, not immediately life-threatening  |
| 🔴 Red   | Emergency    | Seek immediate professional medical attention        |

---

## 🧠 AI Output Format

Every AI analysis returns a structured result containing:

- **Disease** — Most likely condition or general description
- **Confidence** — AI's confidence percentage (0–100%)
- **Emergency Level** — Green / Yellow / Red
- **Reason** — Plain-language clinical reasoning
- **Immediate First Aid** — Step-by-step instructions
- **Precautions** — Things to avoid / watch for
- **Recommended Doctor** — Type of specialist to consult
- **Hospital Visit** — Urgency of seeking in-person care

---

## 🗄️ Database Collections

- **Users** — Account info, hashed password, medical profile (allergies, blood group, chronic conditions, emergency contact)
- **MedicalReports** — Each AI analysis result, linked to a user, including symptoms, image path, and full AI output

---

## 🔌 API Routes

| Method | Route                | Description                       | Auth |
|--------|----------------------|------------------------------------|------|
| POST   | `/api/auth/signup`   | Register a new user                | ❌   |
| POST   | `/api/auth/login`    | Login and receive JWT              | ❌   |
| GET    | `/api/auth/me`       | Get current logged-in user         | ✅   |
| POST   | `/api/analysis`      | Submit symptoms/image for AI triage| ✅   |
| GET    | `/api/reports`       | Get all reports for logged-in user | ✅   |
| GET    | `/api/reports/:id`   | Get a single report                | ✅   |
| DELETE | `/api/reports/:id`   | Delete a report                    | ✅   |
| GET    | `/api/profile`       | Get user profile                   | ✅   |
| PUT    | `/api/profile`       | Update user profile                | ✅   |

---

## 📖 More Documentation

- See **[INSTALLATION.md](./INSTALLATION.md)** for local setup instructions
- See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for deployment instructions (Vercel + Render + MongoDB Atlas)

---

## 📜 License

MIT License — free to use, modify, and distribute.
