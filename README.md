# Link Analytics Shortener

A modern, lightning-fast URL shortener with real-time analytics, built for production and perfect for hackathons.

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm run install:all
   ```

2. **Run the Development Server**
   ```bash
   npm run dev
   ```
   This will start both the backend (Port 5000) and the frontend locally.

---

## 📡 Deployment Instructions

### 1. Deploying the Backend (Render)
Render is ideal for deploying Node.js web services.
1. Create a new **Web Service** on [Render](https://render.com/).
2. Connect your GitHub repository.
3. Set the following configurations:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Set Environment Variables:
   - `BASE_URL`: The URL of your Render service (e.g., `https://your-backend.onrender.com`)

### 2. Deploying the Frontend (Vercel)
Vercel is the easiest way to deploy Vite + React apps.
1. Create a new Project on [Vercel](https://vercel.com).
2. Connect your repository.
3. Set the following configurations:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Set Environment Variables:
   - `VITE_API_URL`: The URL of your Render backend (e.g., `https://your-backend.onrender.com`)
5. Click **Deploy**.

## 🛠 Tech Stack
- **Frontend**: React (Vite), TailwindCSS, Framer Motion, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: Local JSON Storage (Portable & No-config)
- **Utilities**: `nanoid` (Base62 URL-safe encoding)
