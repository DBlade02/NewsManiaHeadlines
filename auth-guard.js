// Authentication Guard - Checks if user is logged in
(function () {
    'use strict';

    // Check if we're on the auth page - if so, skip guard
    if (window.location.pathname.includes('auth.html')) {
        // If already logged in, redirect to index
        const token = localStorage.getItem('authToken');
        if (token) {
            window.location.href = 'index.html';
        }
        return;
    }

    // For all other pages, check authentication
    const token = localStorage.getItem('authToken');

    if (!token) {
        // Not logged in - redirect to auth page
        console.log('No auth token found, redirecting to login...');
        window.location.href = 'auth.html';
        return;
    }

    // Token exists - verify it's valid by making a test request
    // This is optional but recommended for security
    fetch('http://localhost:8080/api/users/profile', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Invalid token');
            }
            return response.json();
        })
        .then(userData => {
            console.log('✅ User authenticated:', userData.email);

            // Update user data in localStorage if needed
            if (userData.name && !localStorage.getItem('userName')) {
                localStorage.setItem('userName', userData.name);
            }
            if (userData.profile_image && !localStorage.getItem('profileImage')) {
                localStorage.setItem('profileImage', userData.profile_image);
            }
        })
        .catch(error => {
            console.error('Authentication failed:', error);
            // Token is invalid or expired - clear and redirect
            localStorage.removeItem('authToken');
            localStorage.removeItem('loggedInUser');
            localStorage.removeItem('userName');
            window.location.href = 'auth.html';
        });
})();

// Logout function - call this when user clicks logout
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userName');
    localStorage.removeItem('profileImage');
    localStorage.removeItem('profileName');
    localStorage.removeItem('profileEmail');
    window.location.href = 'auth.html';
}
