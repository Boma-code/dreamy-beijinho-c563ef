// Database Utility Functions using Trickle API
// Credentials Database
const CREDENTIALS_DB = {
    admin: [
        {
            email: 'karimicolin254@gmail.com',
            password: 'Koigi33$$',
            role: 'admin',
            name: 'Admin User',
            objectId: 'admin-1'
        }
    ],
    seller: [
        {
            email: 'jane@example.com',
            password: 'demo123',
            role: 'seller',
            name: 'Jane Doe',
            objectId: 'seller-1'
        }
    ]
};

// Global mock storage for Trickle objects - starts empty for clean deployment
window.TRICKLE_STORAGE = window.TRICKLE_STORAGE || {
    books: []
};

// Mock Trickle API functions for browser-based development
window.trickleListObjects = async function(objectType, limit = 100, includeData = true) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (objectType === 'books') {
        return {
            items: window.TRICKLE_STORAGE.books.slice(0, limit)
        };
    }
    return { items: [] };
};

window.trickleGetObject = async function(objectType, objectId) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));
    
    if (objectType === 'books') {
        return window.TRICKLE_STORAGE.books.find(b => b.objectId === objectId) || null;
    }
    return null;
};

/**
 * Fetch all featured books (for now, just the latest approved ones)
 */
async function getFeaturedBooks(limit = 6) {
    try {
        // In a real app we might filter by a 'featured' flag, 
        // but here we just get all and filter in memory or get latest
        const response = await trickleListObjects('books', 100, true);
        if (!response || !response.items) return [];
        
        return response.items
            .filter(item => item.objectData.status === 'approved')
            .slice(0, limit);
    } catch (error) {
        console.error("Failed to fetch featured books:", error);
        return [];
    }
}

/**
 * Fetch a single book by ID
 */
async function getBookById(bookId) {
    try {
        const response = await trickleGetObject('books', bookId);
        return response;
    } catch (error) {
        console.error(`Failed to fetch book ${bookId}:`, error);
        return null;
    }
}

/**
 * Get current user from localStorage
 */
function getCurrentUser() {
    const userStr = localStorage.getItem('boomi_user');
    return userStr ? JSON.parse(userStr) : null;
}

/**
 * Login with email and password
 * Supports both admin and seller roles
 */
async function loginUser(email, password, userType = 'seller') {
    try {
        let credentials = CREDENTIALS_DB[userType] || CREDENTIALS_DB.seller;
        
        const user = credentials.find(u => 
            u.email === email && u.password === password
        );
        
        if (user) {
            // Store user in localStorage
            localStorage.setItem('boomi_user', JSON.stringify(user));
            return user;
        }
        
        return null;
    } catch (error) {
        console.error("Login failed:", error);
        return null;
    }
}

/**
 * Create a new user account
 * Automatically registers as seller/author
 */
async function createUser(name, email, password, userType = 'seller') {
    try {
        // Check if email already exists
        let allUsers = [...(CREDENTIALS_DB.admin || []), ...(CREDENTIALS_DB.seller || [])];
        if (allUsers.some(u => u.email === email)) {
            console.error("Email already registered");
            return null;
        }

        // Create new user object
        const newUser = {
            email: email,
            password: password,
            role: userType,
            name: name,
            objectId: `${userType}-${Date.now()}`,
            createdAt: new Date().toISOString()
        };

        // Add to appropriate credentials database
        if (!CREDENTIALS_DB[userType]) {
            CREDENTIALS_DB[userType] = [];
        }
        CREDENTIALS_DB[userType].push(newUser);

        // Store user in localStorage
        localStorage.setItem('boomi_user', JSON.stringify(newUser));
        return newUser;
    } catch (error) {
        console.error("Sign up failed:", error);
        return null;
    }
}