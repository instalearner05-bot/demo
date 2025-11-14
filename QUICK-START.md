# Quick Start Guide - AIpreneurs Management Panel

## ⚡ Get Running in 30 Seconds

### Step 1: Start the Server

**Windows (Easiest):**
```
Double-click: start-server.bat
```

**Or use Python:**
```
Open Command Prompt/PowerShell
cd c:\Intern Project
python -m http.server 8000
```

### Step 2: Open Browser
Go to: **http://localhost:8000**

### Step 3: Login with Demo Account
- Email: **admin@test.com**
- Password: **password123**

That's it! ✅

---

## 🎯 Demo Accounts to Try

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@test.com | password123 |
| Super Admin | superadmin@test.com | password123 |
| Participant | participant@test.com | password123 |
| Jury | jury@test.com | password123 |
| Volunteer | volunteer@test.com | password123 |

---

## 📚 What Each Role Can Do

### 👑 Super Admin (superadmin@test.com)
- Manage all users
- View all participants
- Create tasks & announcements
- Access analytics
- Full system control

### ⚙️ Admin (admin@test.com)
- Manage participants (add/edit/delete)
- Create and manage tasks
- Post announcements
- Review submissions
- Export data to CSV

### 👥 Participant (participant@test.com)
- View announcements
- See assigned tasks
- Submit work
- Track progress

### ⭐ Jury (jury@test.com)
- View approved projects
- Score projects (1-10)
- See leaderboard
- Review rankings

### 🤝 Volunteer (volunteer@test.com)
- Review pending submissions
- Approve/Reject work
- Request revisions
- Track activity

---

## ✨ Features You Can Test

### Dashboard
- [ ] Login with different roles
- [ ] Notice how dashboard changes
- [ ] View statistics and recent activity

### Participants (Admin Only)
- [ ] Add new participant
- [ ] Search/filter participants
- [ ] Export to CSV
- [ ] Delete participant

### Tasks (Admin Only)
- [ ] Create new task
- [ ] Set deadline
- [ ] Upload task file
- [ ] View all tasks

### Announcements (Admin Only)
- [ ] Post announcement
- [ ] Set priority (Normal/High/Urgent)
- [ ] See all announcements

### Submissions (Volunteer)
- [ ] View pending submissions
- [ ] Approve submission
- [ ] Reject submission
- [ ] Request revision

### Jury (Jury Only)
- [ ] Score projects (1-10)
- [ ] View leaderboard
- [ ] See auto-calculated rankings

### Logout
- [ ] Click logout in sidebar
- [ ] Login with different account

---

## 🐛 Troubleshooting

### "Cannot connect to localhost"
**Fix:**
- Make sure you ran the server command
- Check terminal shows "Server running on http://localhost:8000"
- Try port 8000 in address bar
- If still stuck, try: `python -m http.server 9000` and visit http://localhost:9000

### "Login fails"
**Fix:**
- Check email matches exactly (copy-paste if needed)
- Password is case-sensitive: **password123**
- Clear browser cache (Ctrl+Shift+Delete)
- Try different demo account

### "Page shows 404"
**Fix:**
- Make sure you're at http://localhost:8000 (not 8080 or 5500)
- Check server is still running in terminal
- Refresh page (Ctrl+R)

### "Nothing loads / Blank page"
**Fix:**
- Open browser console (F12 → Console tab)
- Check for error messages
- Clear cache and reload (Ctrl+Shift+R)
- Try different browser

### "Features missing for my role"
**This is correct!** Each role sees different features:
- Admin sees: Participants, Tasks, Announcements, Users
- Participant sees: My Tasks, My Progress
- Jury sees: Evaluation, Leaderboard
- Volunteer sees: Review Submissions

---

## 🔧 Advanced: Use Real Firebase

1. Go to https://console.firebase.google.com
2. Create new project
3. Copy your config from Project Settings
4. Edit `firebase-config.js` with your credentials
5. Add Firestore and Storage rules (in comments)
6. Reload app - it will use real Firebase!

---

## 📱 Test on Mobile

**Same process:**
- Get your computer's IP (run `ipconfig` in CMD, find IPv4)
- On phone, visit: `http://YOUR_IP:8000`
- Login and test on mobile

---

## 📞 Still Having Issues?

1. **Check Files Exist:**
   - c:\Intern Project\index.html
   - c:\Intern Project\login.html
   - c:\Intern Project\dashboard.html
   - c:\Intern Project\firebase-config.js
   - c:\Intern Project\demo-mode.js
   - c:\Intern Project\script.js
   - c:\Intern Project\style.css

2. **Check Console (F12):**
   - Open browser DevTools
   - Go to Console tab
   - Look for error messages
   - Share error with support

3. **Try Port 3000:**
   ```
   python -m http.server 3000
   Visit http://localhost:3000
   ```

---

## 🎉 You're All Set!

The application is **fully functional and ready to use**.

Enjoy testing AIpreneurs Management Panel! 🚀
