# 🔥 Firebase Setup Guide — ATM Simulation System

## Step 1: Create a Firebase Project

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add Project** → name it (e.g. `smart-atm`) → Continue → Create Project

---

## Step 2: Enable Email/Password Authentication

1. In the Firebase Console, go to **Build → Authentication**
2. Click **Get Started**
3. Under **Sign-in method**, enable **Email/Password** → Save

---

## Step 3: Get Frontend Config (React)

1. Go to **Project Settings** (gear icon) → **General** tab
2. Scroll to **Your apps** → click **Add app** → choose **Web (`</>`)**
3. Register the app (e.g. `atm-frontend`) — no need for Firebase Hosting
4. Copy the config values shown:

```js
apiKey: "..."
authDomain: "..."
projectId: "..."
appId: "..."
```

5. Open `frontend/.env` and paste:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

---

## Step 4: Get Backend Service Account Key (Node.js Admin)

1. Go to **Project Settings** → **Service accounts** tab
2. Click **Generate new private key** → **Generate Key**
3. A `.json` file will be downloaded — rename it to `serviceAccountKey.json`
4. Move it to: `backend/config/serviceAccountKey.json`

> ⚠️ **Never commit this file to Git!** It's already in `.gitignore`.

Also update `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart_atm
FIREBASE_PROJECT_ID=your_project_id
```

---

## Step 5: Restart the Backend

```bash
cd backend
npm run dev
```

You should see:
```
MongoDB Connected Successfully
Server started on port 5000
```

---

## ✅ Done!

| Component | URL |
|-----------|-----|
| Frontend  | http://localhost:3000 |
| Backend   | http://localhost:5000 |
