/**
 * Firebase Configuration File
 * AIpreneurs Global Challenge 2025 Management Panel
 * 
 * INSTRUCTIONS:
 * 1. Create a Firebase project at https://console.firebase.google.com
 * 2. Enable Authentication (Email/Password), Firestore Database, and Storage
 * 3. Copy your Firebase config from Project Settings
 * 4. Replace the placeholder values below
 */

// Firebase SDK imports via CDN (add these script tags to your HTML <head>):
// <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js"></script>
// <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js"></script>
// <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js"></script>
// <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js"></script>

// ============================================
// FIREBASE CONFIGURATION - UPDATE WITH YOUR CREDENTIALS
// ============================================
// Demo Configuration - Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDemoKey123456789", // Replace with your API Key
  authDomain: "aipreneurs-demo.firebaseapp.com", // Replace with your auth domain
  projectId: "aipreneurs-demo-2025", // Replace with your project ID
  storageBucket: "aipreneurs-demo-2025.appspot.com", // Replace with your bucket
  messagingSenderId: "123456789", // Replace with your messaging ID
  appId: "1:123456789:web:abc123def456" // Replace with your app ID
};

// Initialize Firebase with error handling
let auth, db, storage;
let firebaseInitialized = false;

try {
  if (firebase && !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
    firebaseInitialized = true;
  } else if (firebase && firebase.apps.length) {
    firebaseInitialized = true;
  }
  
  // ============================================
  // FIREBASE SERVICES INITIALIZATION
  // ============================================
  if (firebaseInitialized) {
    auth = firebase.auth();
    db = firebase.firestore();
    storage = firebase.storage();
  }
} catch (error) {
  console.warn('Firebase initialization warning:', error.message);
  console.log('Using demo mode without Firebase');
}

// ============================================
// FIRESTORE RULES (Add these to your Firestore):
// ============================================
/*
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection - User specific and admin access
    match /users/{userId} {
      allow read: if request.auth.uid == userId || isAdmin();
      allow write: if request.auth.uid == userId || isSuperAdmin();
      allow delete: if isSuperAdmin();
    }
    
    // Tasks collection - Admins write, all authenticated users read
    match /tasks/{taskId} {
      allow read: if isAuthenticated();
      allow write: if isAdmin() || isSuperAdmin();
      allow delete: if isAdmin() || isSuperAdmin();
    }
    
    // Submissions collection - Users can write their own, admins/volunteers can read
    match /submissions/{submissionId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update: if isSubmissionOwner() || isVolunteer() || isAdmin();
      allow delete: if isSubmissionOwner() || isAdmin();
    }
    
    // Announcements collection - Admins write, all authenticated users read
    match /announcements/{announcementId} {
      allow read: if isAuthenticated();
      allow write: if isAdmin() || isSuperAdmin();
      allow delete: if isAdmin() || isSuperAdmin();
    }
    
    // Logs collection - Track user activities
    match /logs/{logId} {
      allow read: if isAdmin() || isSuperAdmin();
      allow create: if isAuthenticated();
      allow delete: if isSuperAdmin();
    }
    
    // Jury Evaluation scores
    match /evaluations/{evaluationId} {
      allow read: if isJury() || isAdmin() || isSuperAdmin();
      allow write: if isJury() || isAdmin() || isSuperAdmin();
      allow delete: if isAdmin() || isSuperAdmin();
    }
  }
  
  // ========== HELPER FUNCTIONS ==========
  function isAuthenticated() {
    return request.auth != null;
  }
  
  function isAdmin() {
    return isAuthenticated() && 
           get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['Admin', 'Super Admin'];
  }
  
  function isSuperAdmin() {
    return isAuthenticated() && 
           get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'Super Admin';
  }
  
  function isVolunteer() {
    return isAuthenticated() && 
           get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['Volunteer', 'Review Team'];
  }
  
  function isJury() {
    return isAuthenticated() && 
           get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'Jury';
  }
  
  function isSubmissionOwner() {
    return isAuthenticated() && 
           get(/databases/$(database)/documents/submissions/$(resource.id)).data.userId == request.auth.uid;
  }
}
*/

// ============================================
// STORAGE RULES (Add these to your Firebase Storage):
// ============================================
/*
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    
    // Allow users to upload to their own folder
    match /submissions/{userId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    // Allow admins to manage all submissions
    match /submissions/{allPaths=**} {
      allow write: if getUserRole(request.auth.uid) in ['Admin', 'Super Admin'];
    }
    
    // Task files - read by all authenticated, write by admin
    match /tasks/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if getUserRole(request.auth.uid) in ['Admin', 'Super Admin'];
    }
  }
}

function getUserRole(uid) {
  return firestore.get(/databases/(default)/documents/users/$(uid)).data.role;
}
*/

// ============================================
// EXPORT FOR USE IN OTHER SCRIPTS
// ============================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { auth, db, storage };
}
