

(function() {

    const rotateOverlay = document.getElementById('rotate-overlay');
    const mainPageUrl = 'index.html'; // The page to go to

    function checkAndRedirect() {
        // Check if width is greater than height
        const isLandscape = window.innerWidth > window.innerHeight;

        if (isLandscape) {
            // Already landscape? Go to the main page immediately.
            window.location.replace(mainPageUrl); // Use replace to avoid back button issue
        } else {
            // Portrait? Show the rotation message.
            if (rotateOverlay) {
                rotateOverlay.style.display = 'flex';
            }
        }
    }

    // Check orientation when the page finishes loading
    window.addEventListener('DOMContentLoaded', checkAndRedirect);

    // Also check when the window is resized or orientation changes
    window.addEventListener('resize', checkAndRedirect);
    // Some mobile browsers use orientationchange
    window.addEventListener('orientationchange', checkAndRedirect);

})();