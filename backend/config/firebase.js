const admin = require("firebase-admin");

// Support both service account file (if it exists) and environment variables
let firebaseApp;

if (!admin.apps.length) {
  try {
    // Try to load the service account key file if it exists
    const serviceAccount = require("./serviceAccountKey.json");
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (e) {
    // Fall back to environment variable based initialization
    if (process.env.FIREBASE_PROJECT_ID) {
      firebaseApp = admin.initializeApp({
        credential: admin.credential.applicationDefault(),
        projectId: process.env.FIREBASE_PROJECT_ID,
      });
    } else {
      console.warn(
        "⚠️  Firebase Admin not configured. Token verification will be skipped.\n" +
        "   Add serviceAccountKey.json to backend/config/ OR set FIREBASE_PROJECT_ID in .env"
      );
      // Create a mock admin to prevent app crash
      firebaseApp = null;
    }
  }
}

module.exports = admin;