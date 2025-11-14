/**
 * Demo Mode for Testing Without Firebase
 * This file provides mock data and functions for testing
 */

// Mock database for demo mode
const demoDatabase = {
  users: [
    {
      id: '1',
      uid: '1',
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'password123',
      role: 'Admin',
      institution: 'Test Institution',
      status: 'Active',
      createdAt: new Date('2025-01-01'),
      lastLogin: new Date()
    },
    {
      id: '2',
      uid: '2',
      name: 'Super Admin',
      email: 'superadmin@test.com',
      password: 'password123',
      role: 'Super Admin',
      institution: 'Head Office',
      status: 'Active',
      createdAt: new Date('2025-01-01'),
      lastLogin: new Date()
    },
    {
      id: '3',
      uid: '3',
      name: 'John Participant',
      email: 'participant@test.com',
      password: 'password123',
      role: 'Participant',
      institution: 'Tech University',
      status: 'Approved',
      createdAt: new Date('2025-01-15'),
      lastLogin: new Date()
    },
    {
      id: '4',
      uid: '4',
      name: 'Sarah Jury',
      email: 'jury@test.com',
      password: 'password123',
      role: 'Jury',
      institution: 'Innovation Labs',
      status: 'Active',
      createdAt: new Date('2025-01-01'),
      lastLogin: new Date()
    },
    {
      id: '5',
      uid: '5',
      name: 'Mike Volunteer',
      email: 'volunteer@test.com',
      password: 'password123',
      role: 'Volunteer',
      institution: 'Community Center',
      status: 'Active',
      createdAt: new Date('2025-01-05'),
      lastLogin: new Date()
    }
  ],
  tasks: [
    {
      id: '1',
      title: 'AI Solution Design',
      description: 'Design an innovative AI solution to solve a real-world problem',
      deadline: new Date('2025-02-28'),
      fileUrl: null,
      createdBy: '1',
      createdAt: new Date('2025-01-10'),
      status: 'Active'
    },
    {
      id: '2',
      title: 'Prototype Development',
      description: 'Develop a working prototype of your AI solution',
      deadline: new Date('2025-03-15'),
      fileUrl: null,
      createdBy: '1',
      createdAt: new Date('2025-01-10'),
      status: 'Active'
    }
  ],
  submissions: [
    {
      id: '1',
      taskId: '1',
      userId: '3',
      participantName: 'John Participant',
      title: 'AI-Powered Healthcare Monitor',
      fileUrl: 'https://example.com/submission1.pdf',
      status: 'Approved',
      createdAt: new Date('2025-02-01'),
      reviewedBy: '5',
      reviewedAt: new Date('2025-02-05'),
      feedback: 'Great work!'
    },
    {
      id: '2',
      taskId: '2',
      userId: '3',
      participantName: 'John Participant',
      title: 'Healthcare Prototype v1.0',
      fileUrl: 'https://example.com/submission2.zip',
      status: 'Pending',
      createdAt: new Date('2025-02-20'),
      averageScore: 0
    }
  ],
  announcements: [
    {
      id: '1',
      title: 'Welcome to AIpreneurs Challenge 2025',
      content: 'We are excited to announce the start of AIpreneurs Global Challenge 2025. This is your opportunity to showcase innovative AI solutions.',
      priority: 'High',
      authorId: '2',
      authorName: 'Super Admin',
      createdAt: new Date('2025-01-01')
    },
    {
      id: '2',
      title: 'Task 1 Deadline Extended',
      content: 'Due to popular request, we have extended the deadline for Task 1 to February 28, 2025.',
      priority: 'Normal',
      authorId: '1',
      authorName: 'Admin User',
      createdAt: new Date('2025-01-15')
    }
  ],
  evaluations: [
    {
      id: '1',
      submissionId: '1',
      participantName: 'John Participant',
      projectTitle: 'AI-Powered Healthcare Monitor',
      juryId: '4',
      juryName: 'Sarah Jury',
      score: 9,
      createdAt: new Date('2025-02-10')
    }
  ],
  logs: [
    {
      id: '1',
      userId: '1',
      action: 'Login',
      description: 'Admin User logged in',
      timestamp: new Date(),
      metadata: {}
    }
  ]
};

// Mock auth object for demo mode
const mockAuth = {
  currentUser: null,
  currentSession: null,
  
  signInWithEmailAndPassword: async function(email, password) {
    const user = demoDatabase.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      this.currentSession = { user: { uid: user.uid } };
      sessionStorage.setItem('currentUser', JSON.stringify(user));
      return { user: { uid: user.uid } };
    }
    throw new Error('Invalid email or password');
  },
  
  createUserWithEmailAndPassword: async function(email, password) {
    if (demoDatabase.users.find(u => u.email === email)) {
      throw new Error('Email already in use');
    }
    const newUser = {
      id: String(demoDatabase.users.length + 1),
      uid: String(demoDatabase.users.length + 1),
      name: email.split('@')[0],
      email: email,
      password: password,
      role: 'Participant',
      institution: 'N/A',
      status: 'Pending',
      createdAt: new Date(),
      lastLogin: new Date()
    };
    demoDatabase.users.push(newUser);
    this.currentUser = newUser;
    this.currentSession = { user: { uid: newUser.uid } };
    return { user: { uid: newUser.uid } };
  },
  
  signOut: async function() {
    this.currentUser = null;
    this.currentSession = null;
    sessionStorage.removeItem('currentUser');
  },
  
  onAuthStateChanged: function(callback) {
    const user = sessionStorage.getItem('currentUser');
    if (user) {
      this.currentUser = JSON.parse(user);
      callback({ uid: this.currentUser.uid });
    } else {
      callback(null);
    }
  },
  
  sendPasswordResetEmail: async function(email) {
    const user = demoDatabase.users.find(u => u.email === email);
    if (user) {
      console.log('Password reset email would be sent to:', email);
      return true;
    }
    throw new Error('User not found');
  }
};

// Mock Firestore for demo mode
const mockFirestore = {
  collection: function(collectionName) {
    return {
      collectionName: collectionName,
      doc: function(docId) {
        return {
          collectionName: collectionName,
          docId: docId,
          get: async function() {
            const data = demoDatabase[collectionName]?.find(d => d.id === docId);
            return {
              exists: !!data,
              data: () => data || {},
              id: docId
            };
          },
          set: async function(data) {
            if (!demoDatabase[collectionName]) {
              demoDatabase[collectionName] = [];
            }
            const index = demoDatabase[collectionName].findIndex(d => d.id === docId);
            if (index >= 0) {
              demoDatabase[collectionName][index] = { id: docId, ...data };
            } else {
              demoDatabase[collectionName].push({ id: docId, ...data });
            }
          },
          update: async function(data) {
            if (!demoDatabase[collectionName]) return;
            const index = demoDatabase[collectionName].findIndex(d => d.id === docId);
            if (index >= 0) {
              demoDatabase[collectionName][index] = { ...demoDatabase[collectionName][index], ...data };
            }
          },
          delete: async function() {
            if (!demoDatabase[collectionName]) return;
            demoDatabase[collectionName] = demoDatabase[collectionName].filter(d => d.id !== docId);
          }
        };
      },
      add: async function(data) {
        if (!demoDatabase[collectionName]) {
          demoDatabase[collectionName] = [];
        }
        const id = String(Date.now());
        demoDatabase[collectionName].push({ id, ...data });
        return { id };
      },
      where: function(field, operator, value) {
        this.field = field;
        this.operator = operator;
        this.value = value;
        return this;
      },
      orderBy: function(field, direction) {
        this.orderByField = field;
        this.orderByDirection = direction || 'asc';
        return this;
      },
      limit: function(num) {
        this.limitNum = num;
        return this;
      },
      get: async function() {
        let data = demoDatabase[collectionName] || [];
        
        // Apply where filter
        if (this.field) {
          data = data.filter(d => {
            if (this.operator === '==') return d[this.field] === this.value;
            if (this.operator === '<') return d[this.field] < this.value;
            if (this.operator === '>') return d[this.field] > this.value;
            return true;
          });
        }
        
        // Apply ordering
        if (this.orderByField) {
          data.sort((a, b) => {
            const aVal = a[this.orderByField];
            const bVal = b[this.orderByField];
            if (this.orderByDirection === 'desc') {
              return bVal > aVal ? 1 : -1;
            }
            return aVal > bVal ? 1 : -1;
          });
        }
        
        // Apply limit
        if (this.limitNum) {
          data = data.slice(0, this.limitNum);
        }
        
        return {
          docs: data.map(d => ({
            id: d.id,
            data: () => d,
            exists: true
          })),
          empty: data.length === 0
        };
      }
    };
  }
};

// Mock Storage for demo mode
const mockStorage = {
  ref: function(path) {
    return {
      put: async function(file) {
        return {
          ref: {
            getDownloadURL: async function() {
              return `https://example.com/files/${Date.now()}_${file.name}`;
            }
          }
        };
      }
    };
  }
};

// Use demo versions if Firebase is not available
if (!firebaseInitialized) {
  console.log('Using Demo Mode - Firebase not configured');
  auth = mockAuth;
  db = mockFirestore;
  storage = mockStorage;
  window.demoMode = true;
} else {
  window.demoMode = false;
}
