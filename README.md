# 🏧 Smart ATM Simulator

> A full-stack ATM simulation system with real authentication, live balance management, and transaction history — built with React, Node.js, Firebase & MongoDB.

---

## ✨ Features

- 🔐 **Firebase Authentication** — Register & login with email/password
- 💰 **Deposit & Withdraw** — Real-time balance updates stored in MongoDB
- 📋 **Transaction History** — Full log of every deposit and withdrawal
- 🛡️ **Secure API** — Every backend route protected with Firebase ID token verification
- ⚡ **Fast & Lightweight** — No bloated libraries, just clean React + Express

---

## 🧱 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 19, React Router v7, Axios    |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB (Mongoose)                  |
| Auth       | Firebase Authentication             |
| Admin SDK  | Firebase Admin (token verification) |

---

## 📁 Project Structure

```
atm-simulation-system/
├── backend/
│   ├── config/
│   │   ├── db.js                  # MongoDB connection
│   │   ├── firebase.js            # Firebase Admin SDK init
│   │   └── serviceAccountKey.json # 🔒 Your Firebase key (NOT committed)
│   ├── middleware/
│   │   └── verifyToken.js         # JWT verification middleware
│   ├── models/
│   │   ├── User.js
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── account.js
│   │   └── transactions.js
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── firebase/
│   │   │   └── firebaseConfig.js  # Firebase client init
│   │   ├── hooks/
│   │   │   └── useAuthState.js    # Auth state listener
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Deposit.jsx
│   │   │   ├── Withdraw.jsx
│   │   │   └── Transactions.jsx
│   │   ├── services/
│   │   │   └── api.js             # Axios API client
│   │   └── App.js
│   └── .env
│
├── FIREBASE_SETUP.md              # 🔥 Firebase setup guide
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/try/download/community) running locally
- A [Firebase](https://console.firebase.google.com/) project with Email/Password auth enabled

---

### 1. Clone the repo

```bash
git clone https://github.com/aragulkumar/atm-simulation-system.git
cd atm-simulation-system
```

### 2. Set up Firebase

Follow the full guide in **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)** to:
- Get your frontend Firebase config
- Download your `serviceAccountKey.json` for the backend

### 3. Configure environment variables

**`backend/.env`**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart_atm
FIREBASE_PROJECT_ID=your_firebase_project_id
```

**`frontend/.env`**
```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### 4. Run the backend

```bash
cd backend
npm install
npm run dev
# ✅ Server started on port 5000
```

### 5. Run the frontend

```bash
cd frontend
npm install
npm start
# ✅ App running on http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint                  | Auth Required | Description              |
|--------|---------------------------|:-------------:|--------------------------|
| POST   | `/api/auth/login`         | ❌            | Register/login user      |
| GET    | `/api/account/balance`    | ✅            | Get current balance      |
| POST   | `/api/account/deposit`    | ✅            | Deposit money            |
| POST   | `/api/account/withdraw`   | ✅            | Withdraw money           |
| GET    | `/api/transactions`       | ✅            | Get transaction history  |

---

## 🔒 Security Notes

- `serviceAccountKey.json` is **gitignored** — never commit it
- All API routes (except `/api/auth/login`) require a valid Firebase Bearer token
- Passwords are managed entirely by Firebase — never stored in MongoDB

---

## 🤝 Contributing

1. Fork the repo
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

MIT © [Ragul Kumar](https://github.com/aragulkumar)