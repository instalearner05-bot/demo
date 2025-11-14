/**
 * AIpreneurs Global Challenge 2025 - Management Panel
 * Main JavaScript Logic
 * Handles shared functionality across all pages
 */

// ========================================
// INITIALIZATION & SETUP
// ========================================

/**
 * Initialize Firebase
 * Called automatically when firebase-config.js is loaded
 */
function initializeApp() {
    console.log('AIpreneurs Management Panel - Initializing...');
    // Firebase is initialized in firebase-config.js
    // Auth state listener is set up in individual pages
}

// ========================================
// AUTHENTICATION UTILITIES
// ========================================

/**
 * Check if user is authenticated
 * @returns {Promise<boolean>} - True if user is authenticated
 */
async function isUserAuthenticated() {
    return new Promise((resolve) => {
        auth.onAuthStateChanged(user => {
            resolve(!!user);
        });
    });
}

/**
 * Get current user data
 * @returns {Promise<Object>} - User object with UID and profile data
 */
async function getCurrentUser() {
    return new Promise((resolve, reject) => {
        auth.onAuthStateChanged(async user => {
            if (user) {
                try {
                    const userDoc = await db.collection('users').doc(user.uid).get();
                    if (userDoc.exists) {
                        resolve({
                            uid: user.uid,
                            ...userDoc.data()
                        });
                    } else {
                        reject(new Error('User profile not found'));
                    }
                } catch (error) {
                    reject(error);
                }
            } else {
                resolve(null);
            }
        });
    });
}

/**
 * Check user role permissions
 * @param {string} requiredRole - Role to check for
 * @returns {Promise<boolean>} - True if user has the required role
 */
async function hasRole(requiredRole) {
    const user = await getCurrentUser();
    if (!user) return false;
    return user.role === requiredRole;
}

/**
 * Check if user has one of multiple roles
 * @param {Array<string>} roles - Array of roles to check
 * @returns {Promise<boolean>} - True if user has any of the roles
 */
async function hasAnyRole(roles) {
    const user = await getCurrentUser();
    if (!user) return false;
    return roles.includes(user.role);
}

/**
 * Check if user is admin or super admin
 * @returns {Promise<boolean>}
 */
async function isAdminUser() {
    return await hasAnyRole(['Admin', 'Super Admin']);
}

/**
 * Check if user is super admin
 * @returns {Promise<boolean>}
 */
async function isSuperAdminUser() {
    return await hasRole('Super Admin');
}

// ========================================
// ACTIVITY LOGGING
// ========================================

/**
 * Log user activity to Firestore
 * @param {string} userId - User ID
 * @param {string} action - Action performed
 * @param {string} description - Detailed description
 * @param {Object} metadata - Additional metadata
 */
async function logActivity(userId, action, description, metadata = {}) {
    try {
        await db.collection('logs').add({
            userId: userId,
            action: action,
            description: description,
            timestamp: new Date(),
            metadata: metadata,
            userAgent: navigator.userAgent
        });
    } catch (error) {
        console.error('Error logging activity:', error);
    }
}

/**
 * Get activity logs for a user
 * @param {string} userId - User ID
 * @param {number} limit - Number of logs to retrieve
 * @returns {Promise<Array>}
 */
async function getUserActivityLogs(userId, limit = 50) {
    try {
        const snapshot = await db.collection('logs')
            .where('userId', '==', userId)
            .orderBy('timestamp', 'desc')
            .limit(limit)
            .get();

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving activity logs:', error);
        return [];
    }
}

// ========================================
// PARTICIPANT MANAGEMENT
// ========================================

/**
 * Create a new participant
 * @param {Object} participantData - Participant information
 * @returns {Promise<string>} - New participant ID
 */
async function createParticipant(participantData) {
    try {
        const docRef = await db.collection('users').add({
            ...participantData,
            role: 'Participant',
            status: participantData.status || 'Pending',
            createdAt: new Date(),
            lastUpdated: new Date()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating participant:', error);
        throw error;
    }
}

/**
 * Update participant information
 * @param {string} participantId - Participant ID
 * @param {Object} updateData - Data to update
 */
async function updateParticipant(participantId, updateData) {
    try {
        await db.collection('users').doc(participantId).update({
            ...updateData,
            lastUpdated: new Date()
        });
    } catch (error) {
        console.error('Error updating participant:', error);
        throw error;
    }
}

/**
 * Get all participants
 * @param {Object} filters - Filter options
 * @returns {Promise<Array>}
 */
async function getAllParticipants(filters = {}) {
    try {
        let query = db.collection('users').where('role', '==', 'Participant');

        // Apply filters
        if (filters.status) {
            query = query.where('status', '==', filters.status);
        }
        if (filters.institution) {
            query = query.where('institution', '==', filters.institution);
        }

        const snapshot = await query.get();
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving participants:', error);
        return [];
    }
}

/**
 * Search participants by name or email
 * @param {string} searchTerm - Search term
 * @returns {Promise<Array>}
 */
async function searchParticipants(searchTerm) {
    try {
        const participants = await getAllParticipants();
        return participants.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    } catch (error) {
        console.error('Error searching participants:', error);
        return [];
    }
}

/**
 * Delete participant
 * @param {string} participantId - Participant ID
 */
async function deleteParticipant(participantId) {
    try {
        await db.collection('users').doc(participantId).delete();
    } catch (error) {
        console.error('Error deleting participant:', error);
        throw error;
    }
}

// ========================================
// TASK MANAGEMENT
// ========================================

/**
 * Create a new task
 * @param {Object} taskData - Task information
 * @returns {Promise<string>} - New task ID
 */
async function createTask(taskData) {
    try {
        const docRef = await db.collection('tasks').add({
            ...taskData,
            createdAt: new Date(),
            status: taskData.status || 'Active',
            submissions: []
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating task:', error);
        throw error;
    }
}

/**
 * Update task
 * @param {string} taskId - Task ID
 * @param {Object} updateData - Data to update
 */
async function updateTask(taskId, updateData) {
    try {
        await db.collection('tasks').doc(taskId).update({
            ...updateData,
            updatedAt: new Date()
        });
    } catch (error) {
        console.error('Error updating task:', error);
        throw error;
    }
}

/**
 * Get all tasks
 * @param {Object} filters - Filter options
 * @returns {Promise<Array>}
 */
async function getAllTasks(filters = {}) {
    try {
        let query = db.collection('tasks');

        if (filters.status) {
            query = query.where('status', '==', filters.status);
        }

        const snapshot = await query.orderBy('createdAt', 'desc').get();
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving tasks:', error);
        return [];
    }
}

/**
 * Delete task
 * @param {string} taskId - Task ID
 */
async function deleteTask(taskId) {
    try {
        await db.collection('tasks').doc(taskId).delete();
    } catch (error) {
        console.error('Error deleting task:', error);
        throw error;
    }
}

// ========================================
// SUBMISSION MANAGEMENT
// ========================================

/**
 * Upload participant submission
 * @param {Object} submissionData - Submission information
 * @param {File} file - File to upload
 * @returns {Promise<string>} - New submission ID
 */
async function uploadSubmission(submissionData, file) {
    try {
        let fileUrl = null;

        // Upload file to Storage
        if (file) {
            const storageRef = storage.ref(`submissions/${submissionData.userId}/${Date.now()}_${file.name}`);
            const uploadTask = await storageRef.put(file);
            fileUrl = await uploadTask.ref.getDownloadURL();
        }

        // Create submission record in Firestore
        const docRef = await db.collection('submissions').add({
            ...submissionData,
            fileUrl: fileUrl,
            status: 'Pending',
            createdAt: new Date(),
            updatedAt: new Date()
        });

        return docRef.id;
    } catch (error) {
        console.error('Error uploading submission:', error);
        throw error;
    }
}

/**
 * Get submissions for a task
 * @param {string} taskId - Task ID
 * @returns {Promise<Array>}
 */
async function getTaskSubmissions(taskId) {
    try {
        const snapshot = await db.collection('submissions')
            .where('taskId', '==', taskId)
            .orderBy('createdAt', 'desc')
            .get();

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving submissions:', error);
        return [];
    }
}

/**
 * Update submission status (Approve/Reject/Request Revision)
 * @param {string} submissionId - Submission ID
 * @param {string} status - New status
 * @param {string} reviewerId - Reviewer ID
 * @param {string} feedback - Optional feedback
 */
async function updateSubmissionStatus(submissionId, status, reviewerId, feedback = '') {
    try {
        await db.collection('submissions').doc(submissionId).update({
            status: status,
            reviewedBy: reviewerId,
            reviewedAt: new Date(),
            feedback: feedback,
            updatedAt: new Date()
        });
    } catch (error) {
        console.error('Error updating submission status:', error);
        throw error;
    }
}

/**
 * Get all submissions for review
 * @param {string} status - Filter by status
 * @returns {Promise<Array>}
 */
async function getSubmissionsForReview(status = 'Pending') {
    try {
        const snapshot = await db.collection('submissions')
            .where('status', '==', status)
            .orderBy('createdAt', 'desc')
            .get();

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving submissions for review:', error);
        return [];
    }
}

// ========================================
// ANNOUNCEMENT MANAGEMENT
// ========================================

/**
 * Post new announcement
 * @param {Object} announcementData - Announcement information
 * @returns {Promise<string>} - New announcement ID
 */
async function postAnnouncement(announcementData) {
    try {
        const docRef = await db.collection('announcements').add({
            ...announcementData,
            createdAt: new Date(),
            updatedAt: new Date()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error posting announcement:', error);
        throw error;
    }
}

/**
 * Get all announcements
 * @param {number} limit - Limit results
 * @returns {Promise<Array>}
 */
async function getAllAnnouncements(limit = 50) {
    try {
        const snapshot = await db.collection('announcements')
            .orderBy('createdAt', 'desc')
            .limit(limit)
            .get();

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving announcements:', error);
        return [];
    }
}

/**
 * Delete announcement
 * @param {string} announcementId - Announcement ID
 */
async function deleteAnnouncement(announcementId) {
    try {
        await db.collection('announcements').doc(announcementId).delete();
    } catch (error) {
        console.error('Error deleting announcement:', error);
        throw error;
    }
}

// ========================================
// JURY EVALUATION
// ========================================

/**
 * Submit jury evaluation
 * @param {Object} evaluationData - Evaluation information
 * @returns {Promise<string>} - New evaluation ID
 */
async function submitEvaluation(evaluationData) {
    try {
        const docRef = await db.collection('evaluations').add({
            ...evaluationData,
            createdAt: new Date()
        });

        // Update evaluation in submission
        if (evaluationData.submissionId) {
            await updateJuryScores(evaluationData.submissionId);
        }

        return docRef.id;
    } catch (error) {
        console.error('Error submitting evaluation:', error);
        throw error;
    }
}

/**
 * Get evaluations for a submission
 * @param {string} submissionId - Submission ID
 * @returns {Promise<Array>}
 */
async function getSubmissionEvaluations(submissionId) {
    try {
        const snapshot = await db.collection('evaluations')
            .where('submissionId', '==', submissionId)
            .get();

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving evaluations:', error);
        return [];
    }
}

/**
 * Calculate average score for submission
 * @param {string} submissionId - Submission ID
 * @returns {Promise<number>} - Average score
 */
async function calculateAverageScore(submissionId) {
    try {
        const evaluations = await getSubmissionEvaluations(submissionId);
        if (evaluations.length === 0) return 0;

        const total = evaluations.reduce((sum, eval) => sum + (eval.score || 0), 0);
        return total / evaluations.length;
    } catch (error) {
        console.error('Error calculating average score:', error);
        return 0;
    }
}

/**
 * Update jury scores (recalculate after new evaluation)
 * @param {string} submissionId - Submission ID
 */
async function updateJuryScores(submissionId) {
    try {
        const avgScore = await calculateAverageScore(submissionId);
        await db.collection('submissions').doc(submissionId).update({
            averageScore: avgScore,
            updatedAt: new Date()
        });
    } catch (error) {
        console.error('Error updating jury scores:', error);
    }
}

/**
 * Get leaderboard
 * @returns {Promise<Array>} - Ranked participants
 */
async function getLeaderboard() {
    try {
        const snapshot = await db.collection('submissions')
            .where('status', '==', 'Approved')
            .orderBy('averageScore', 'desc')
            .get();

        return snapshot.docs.map((doc, index) => ({
            id: doc.id,
            rank: index + 1,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving leaderboard:', error);
        return [];
    }
}

// ========================================
// FILE MANAGEMENT
// ========================================

/**
 * Upload file to Firebase Storage
 * @param {File} file - File to upload
 * @param {string} path - Storage path
 * @returns {Promise<string>} - Download URL
 */
async function uploadFile(file, path) {
    try {
        const storageRef = storage.ref(`${path}/${Date.now()}_${file.name}`);
        const uploadTask = await storageRef.put(file);
        return await uploadTask.ref.getDownloadURL();
    } catch (error) {
        console.error('Error uploading file:', error);
        throw error;
    }
}

/**
 * Delete file from Firebase Storage
 * @param {string} fileUrl - File URL
 */
async function deleteFile(fileUrl) {
    try {
        const ref = storage.refFromURL(fileUrl);
        await ref.delete();
    } catch (error) {
        console.error('Error deleting file:', error);
        throw error;
    }
}

// ========================================
// USER MANAGEMENT
// ========================================

/**
 * Create new user (Super Admin only)
 * @param {Object} userData - User information
 * @returns {Promise<string>} - New user ID
 */
async function createUser(userData) {
    try {
        // Check if caller is super admin
        const caller = await getCurrentUser();
        if (caller.role !== 'Super Admin') {
            throw new Error('Only Super Admin can create users');
        }

        // Create auth user
        const userCredential = await auth.createUserWithEmailAndPassword(
            userData.email,
            userData.tempPassword || 'TempPassword123!'
        );

        // Create user profile in Firestore
        await db.collection('users').doc(userCredential.user.uid).set({
            uid: userCredential.user.uid,
            name: userData.name,
            email: userData.email,
            role: userData.role,
            institution: userData.institution || 'N/A',
            status: 'Active',
            createdAt: new Date(),
            createdBy: caller.uid
        });

        return userCredential.user.uid;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
}

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {Object} updateData - Data to update
 */
async function updateUserProfile(userId, updateData) {
    try {
        await db.collection('users').doc(userId).update({
            ...updateData,
            updatedAt: new Date()
        });
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
}

/**
 * Get user by ID
 * @param {string} userId - User ID
 * @returns {Promise<Object>}
 */
async function getUserById(userId) {
    try {
        const doc = await db.collection('users').doc(userId).get();
        if (doc.exists) {
            return {
                id: doc.id,
                ...doc.data()
            };
        }
        return null;
    } catch (error) {
        console.error('Error retrieving user:', error);
        return null;
    }
}

/**
 * Get all users
 * @param {string} role - Filter by role
 * @returns {Promise<Array>}
 */
async function getAllUsers(role = null) {
    try {
        let query = db.collection('users');

        if (role) {
            query = query.where('role', '==', role);
        }

        const snapshot = await query.get();
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error retrieving users:', error);
        return [];
    }
}

/**
 * Delete user
 * @param {string} userId - User ID
 */
async function deleteUser(userId) {
    try {
        await db.collection('users').doc(userId).delete();
    } catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
}

// ========================================
// INSTITUTION COORDINATOR FUNCTIONS
// ========================================

/**
 * Parse CSV and get participants data
 * @param {string} csvContent - CSV file content
 * @returns {Array} - Parsed participants
 */
function parseCSV(csvContent) {
    const lines = csvContent.split('\n');
    const participants = [];

    for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) {
            const [name, email, institution] = lines[i].split(',').map(s => s.trim());
            if (name && email && institution) {
                participants.push({ name, email, institution });
            }
        }
    }

    return participants;
}

/**
 * Bulk upload participants from CSV
 * @param {Array} participants - Array of participant objects
 * @param {string} coordinatorId - Coordinator ID
 * @returns {Promise<number>} - Number of participants created
 */
async function bulkUploadParticipants(participants, coordinatorId) {
    try {
        let count = 0;

        for (const participant of participants) {
            try {
                // Create auth user
                const tempPassword = Math.random().toString(36).slice(-8);
                const userCredential = await auth.createUserWithEmailAndPassword(
                    participant.email,
                    tempPassword
                );

                // Create participant profile
                await db.collection('users').doc(userCredential.user.uid).set({
                    uid: userCredential.user.uid,
                    name: participant.name,
                    email: participant.email,
                    role: 'Participant',
                    institution: participant.institution,
                    status: 'Pending',
                    createdAt: new Date(),
                    createdBy: coordinatorId
                });

                count++;
            } catch (error) {
                console.warn(`Failed to create participant ${participant.email}:`, error.message);
            }
        }

        return count;
    } catch (error) {
        console.error('Error bulk uploading participants:', error);
        throw error;
    }
}

// ========================================
// EXPORT FUNCTIONS
// ========================================

/**
 * Export participants to CSV
 * @param {Array} participants - Array of participant objects
 * @param {string} filename - Output filename
 */
function exportToCSV(participants, filename = 'export.csv') {
    let csv = 'Name,Email,Institution,Status,Registered\n';

    participants.forEach(p => {
        const date = new Date(p.createdAt?.toDate?.() || p.createdAt || new Date());
        csv += `"${p.name}","${p.email}","${p.institution}","${p.status}","${date.toLocaleDateString()}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * Export to JSON
 * @param {Array} data - Data to export
 * @param {string} filename - Output filename
 */
function exportToJSON(data, filename = 'export.json') {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// ========================================
// DATA VALIDATION
// ========================================

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} - Validation result and feedback
 */
function validatePasswordStrength(password) {
    const result = {
        isValid: false,
        strength: 'weak',
        feedback: []
    };

    if (password.length < 8) {
        result.feedback.push('Password must be at least 8 characters');
    } else {
        result.feedback.push('✓ Length is sufficient');
    }

    if (!/[A-Z]/.test(password)) {
        result.feedback.push('Add uppercase letters');
    } else {
        result.feedback.push('✓ Has uppercase letters');
    }

    if (!/[a-z]/.test(password)) {
        result.feedback.push('Add lowercase letters');
    } else {
        result.feedback.push('✓ Has lowercase letters');
    }

    if (!/[0-9]/.test(password)) {
        result.feedback.push('Add numbers');
    } else {
        result.feedback.push('✓ Has numbers');
    }

    if (!/[!@#$%^&*]/.test(password)) {
        result.feedback.push('Add special characters (!@#$%^&*)');
    } else {
        result.feedback.push('✓ Has special characters');
    }

    const validFeedback = result.feedback.filter(f => f.includes('✓')).length;
    
    if (validFeedback >= 4) {
        result.strength = 'strong';
        result.isValid = true;
    } else if (validFeedback >= 3) {
        result.strength = 'medium';
        result.isValid = true;
    }

    return result;
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Format date to readable string
 * @param {Date|Object} date - Date to format
 * @param {string} format - Format type ('short', 'long', 'time')
 * @returns {string}
 */
function formatDate(date, format = 'short') {
    const d = date?.toDate?.() || new Date(date);
    
    switch (format) {
        case 'long':
            return d.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        case 'time':
            return d.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            });
        case 'full':
            return d.toLocaleString('en-US');
        default:
            return d.toLocaleDateString();
    }
}

/**
 * Get time ago string (e.g., "2 hours ago")
 * @param {Date|Object} date - Date to compare
 * @returns {string}
 */
function timeAgo(date) {
    const d = date?.toDate?.() || new Date(date);
    const seconds = Math.floor((new Date() - d) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' minutes ago';
    if (seconds < 86400) return Math.floor(seconds / 3600) + ' hours ago';
    if (seconds < 2592000) return Math.floor(seconds / 86400) + ' days ago';
    if (seconds < 31536000) return Math.floor(seconds / 2592000) + ' months ago';
    return Math.floor(seconds / 31536000) + ' years ago';
}

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object}
 */
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Debounce function
 * @param {Function} fn - Function to debounce
 * @param {number} delay - Delay in ms
 * @returns {Function}
 */
function debounce(fn, delay = 300) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}

/**
 * Throttle function
 * @param {Function} fn - Function to throttle
 * @param {number} limit - Time limit in ms
 * @returns {Function}
 */
function throttle(fn, limit = 300) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            fn(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

/**
 * Generate unique ID
 * @returns {string}
 */
function generateUniqueId() {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ========================================
// INITIALIZATION
// ========================================

// Initialize app when script loads
document.addEventListener('DOMContentLoaded', initializeApp);

// Export functions if using modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isUserAuthenticated,
        getCurrentUser,
        hasRole,
        hasAnyRole,
        isAdminUser,
        isSuperAdminUser,
        logActivity,
        getUserActivityLogs,
        createParticipant,
        updateParticipant,
        getAllParticipants,
        searchParticipants,
        deleteParticipant,
        createTask,
        updateTask,
        getAllTasks,
        deleteTask,
        uploadSubmission,
        getTaskSubmissions,
        updateSubmissionStatus,
        getSubmissionsForReview,
        postAnnouncement,
        getAllAnnouncements,
        deleteAnnouncement,
        submitEvaluation,
        getSubmissionEvaluations,
        calculateAverageScore,
        updateJuryScores,
        getLeaderboard,
        uploadFile,
        deleteFile,
        createUser,
        updateUserProfile,
        getUserById,
        getAllUsers,
        deleteUser,
        parseCSV,
        bulkUploadParticipants,
        exportToCSV,
        exportToJSON,
        isValidEmail,
        validatePasswordStrength,
        formatDate,
        timeAgo,
        deepClone,
        debounce,
        throttle,
        generateUniqueId
    };
}
