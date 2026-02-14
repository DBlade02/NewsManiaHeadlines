// Profile Picture Synchronization
// Loads and displays user profile picture on navbar

(function () {
    'use strict';

    // Wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', () => {
        updateProfilePicture();

        // Listen for localStorage changes (from other tabs/windows)
        window.addEventListener('storage', (e) => {
            if (e.key === 'profileImage') {
                updateProfilePicture();
            }
        });
    });

    function updateProfilePicture() {
        const profileIcon = document.querySelector('#profileIcon, .profile-icon');

        if (!profileIcon) {
            return; // Profile icon not on this page
        }

        const profileImage = localStorage.getItem('profileImage');

        if (profileImage) {
            profileIcon.src = profileImage;
            console.log('✅ Profile picture loaded from localStorage');
        } else {
            // Use default image
            profileIcon.src = 'user-profile.avif';
            console.log('ℹ️ Using default profile picture');
        }
    }

    // Make function globally available if needed
    window.updateProfilePicture = updateProfilePicture;
})();
