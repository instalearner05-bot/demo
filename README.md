# AIpreneurs Global Challenge 2025 - Management Panel

A comprehensive, role-based web management system for the AIpreneurs Global Challenge 2025 built with **HTML, CSS, and JavaScript** with **Firebase integration**.

## 🎯 Quick Start (5 minutes)

### Option 1: Run with Start Server Batch File (Windows)
1. Double-click `start-server.bat` in the project folder
2. Open browser to `http://localhost:8000`
3. Login with demo credentials (see below)

### Option 2: Run with Python
```bash
cd c:\Intern Project
python -m http.server 8000
```
Then open `http://localhost:8000` in browser

### Option 3: Use VS Code Live Server
1. Install [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
2. Right-click `index.html` → "Open with Live Server"

## 🔑 Demo Login Credentials

The app works in **DEMO MODE** without Firebase (perfect for testing):

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@test.com | password123 |
| Super Admin | superadmin@test.com | password123 |
| Participant | participant@test.com | password123 |
| Jury | jury@test.com | password123 |
| Volunteer | volunteer@test.com | password123 |

**Try different roles to see how the dashboard changes for each role!**

## 🌟 Features

### 🔐 Authentication & Security
- Firebase Email & Password authentication (or Demo Mode)
- Role-based access control (RBAC) with 7 different roles
- Session tracking with automatic logout on inactivity (15 minutes)
- Password reset functionality
- Secure Firestore and Storage rules

### 👥 User Roles

1. **Super Admin** - Full system control, user management, analytics
2. **Admin** - Participant management, task creation, announcements
3. **Developer** - Technical module management and system testing
4. **Volunteer/Review Team** - Review and evaluate participant submissions
5. **Jury** - Score projects and generate rankings
6. **Institution Coordinator** - Upload participant lists, track institution progress
7. **Participant** - Submit tasks, view announcements and progress

### 📊 Core Modules

- **Dashboard** - Role-specific views with stats and recent activities
- **Participants Management** - Add, edit, delete, search, and export participants
- **Tasks & Submissions** - Upload tasks, manage submissions with status tracking
- **Announcements** - Post and manage event updates
- **Jury Evaluation** - Score submissions and auto-calculate rankings
- **Volunteer Review** - Review submissions (Approve/Reject/Request Revision)
- **Leaderboard** - Display ranked projects by average score
- **User Management** - Super Admin can manage all users
- **Institution Coordinator** - CSV upload for bulk participant registration

## 📋 File Structure

```
c:\Intern Project\
├── index.html           # Landing page with sign-up
├── login.html           # Login page
├── dashboard.html       # Main dashboard with role-based views
├── firebase-config.js   # Firebase configuration
├── demo-mode.js         # Demo mode with mock data
├── script.js            # Core JavaScript functionality
├── style.css            # Complete styling (no frameworks)
├── start-server.bat     # Batch file to start server
└── README.md            # This file
```

## 🚀 Firebase Setup (Optional - for production)

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable these services:
   - **Authentication** (Email/Password)
   - **Firestore Database**
   - **Storage**

### 2. Configure Firebase Credentials

1. Go to Project Settings → General
2. Copy your Firebase config
3. Edit `firebase-config.js` and replace placeholder values:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Add Firestore Security Rules

Copy from `firebase-config.js` comments and paste into Firestore Rules:

```
Rules > Edit Rules > Paste content from firebase-config.js
```

### 4. Add Storage Security Rules

Copy from `firebase-config.js` comments and paste into Storage Rules

### 5. Deploy to Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 📱 Features by Role

### For Super Admin
- ✅ User Management (create, delete users)
- ✅ Analytics and Reports
- ✅ System Settings
- ✅ Full Participant Management
- ✅ Create and Manage Tasks
- ✅ Post Announcements

### For Admin
- ✅ Manage Participants (CRUD)
- ✅ Create and Manage Tasks
- ✅ Post Announcements
- ✅ View Submissions
- ✅ Export Participant Data (CSV)

### For Volunteers
- ✅ View Pending Submissions
- ✅ Approve/Reject Submissions
- ✅ Request Revisions
- ✅ View Announcements

### For Jury
- ✅ Score Projects (1-10)
- ✅ View Leaderboard
- ✅ See Auto-Generated Rankings
- ✅ View Announcements

### For Participants
- ✅ View Announcements
- ✅ Download Tasks
- ✅ Submit Assignments
- ✅ Track Progress

### For Institution Coordinators
- ✅ Bulk Upload Participants (CSV)
- ✅ View Own Institution Participants
- ✅ Track Submissions

## 🎨 UI/UX Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern Styling** - Clean interface with CSS variables
- **Toast Notifications** - Real-time feedback for user actions
- **Loading States** - Visual feedback during operations
- **Modal Dialogs** - For forms and confirmations
- **Data Tables** - With sorting and filtering
- **Dashboard Cards** - Key metrics and statistics
- **Dark-friendly** - Uses light colors suitable for all themes

## 🔧 Key Functions (script.js)

### Authentication
- `getCurrentUser()` - Get current user data
- `hasRole(role)` - Check user role
- `hasAnyRole(roles)` - Check multiple roles

### Data Management
- `createParticipant(data)` - Add participant
- `createTask(data)` - Create task
- `uploadSubmission(data, file)` - Submit files
- `postAnnouncement(data)` - Post announcement
- `submitEvaluation(data)` - Add jury score

### Utilities
- `exportToCSV(data)` - Export data as CSV
- `formatDate(date, format)` - Format dates
- `validatePasswordStrength(password)` - Check password
- `logActivity(userId, action, description)` - Log actions

## 📂 Firestore Collections Structure (When Using Real Firebase)

```
users/
├── uid
│   ├── name
│   ├── email
│   ├── role
│   ├── institution
│   ├── status
│   ├── createdAt
│   └── lastLogin

tasks/
├── taskId
│   ├── title
│   ├── description
│   ├── deadline
│   ├── fileUrl
│   ├── createdBy
│   └── createdAt

submissions/
├── submissionId
│   ├── taskId
│   ├── userId
│   ├── participantName
│   ├── fileUrl
│   ├── status (Pending/Approved/Rejected)
│   ├── createdAt
│   └── reviewedBy

announcements/
├── announcementId
│   ├── title
│   ├── content
│   ├── priority
│   ├── authorId
│   └── createdAt

evaluations/
├── evaluationId
│   ├── submissionId
│   ├── participantName
│   ├── projectTitle
│   ├── juryId
│   ├── score (1-10)
│   └── createdAt

logs/
├── logId
│   ├── userId
│   ├── action
│   ├── description
│   ├── timestamp
│   └── metadata
```

## 🛡️ Security Features

- **Authentication**: Firebase Auth with email/password
- **Role-Based Access Control**: Firestore rules validate user roles
- **Data Isolation**: Users see only relevant data
- **File Security**: Storage rules restrict file access by role
- **Activity Logging**: All actions logged for accountability
- **Session Management**: Auto-logout after 15 minutes of inactivity

## 🧪 Testing

### Test Different Roles
1. Login with different demo accounts
2. Notice how dashboard changes for each role
3. Try different features based on permissions

### Test Features
- **Participants**: Add, edit, delete, search, export
- **Tasks**: Create tasks, view submissions
- **Announcements**: Post announcements
- **Jury**: Score projects, view leaderboard
- **Submissions**: Review and approve/reject

## 🐛 Troubleshooting

### Application won't load
- Check that server is running (port 8000)
- Clear browser cache (Ctrl+Shift+Delete)
- Try different browser

### Login not working
- Check demo credentials are correct
- Verify browser console for errors (F12)
- Try different demo account

### Firebase not working
- Verify config in `firebase-config.js`
- Check Firebase project has required services enabled
- Verify security rules are correctly added

### Features not appearing
- Make sure you're logged in with correct role
- Check browser console for JavaScript errors (F12)
- Clear sessionStorage and reload

## 📖 Technical Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Authentication**: Firebase Authentication (or Demo Mode)
- **Database**: Cloud Firestore (or Mock Database)
- **Storage**: Firebase Cloud Storage (or Mock Storage)
- **Hosting**: Firebase Hosting (recommended) or any static host

## 💻 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 Demo Mode Details

The application includes a built-in **Demo Mode** that works without Firebase:
- Pre-loaded sample data
- Mock database in memory
- Perfect for testing features
- All role-based features fully functional
- Switch to real Firebase anytime

## 🚀 Deployment Options

### 1. Firebase Hosting (Recommended)
```bash
firebase deploy
```

### 2. GitHub Pages
Push to gh-pages branch

### 3. Any Static Host
- Netlify
- Vercel
- AWS S3
- Any web server

## 📞 Support Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Guide](https://firebase.google.com/docs/firestore)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)
- [JavaScript MDN Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 📄 License

Created for AIpreneurs Global Challenge 2025

---

**Version**: 2.0 (With Demo Mode)
**Last Updated**: November 13, 2025
**Status**: ✅ Fully Working
