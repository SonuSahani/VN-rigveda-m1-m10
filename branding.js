/**
 * BRANDING MANAGER
 * Handles initial Loading Screen & Unlock Overlays
 */
const BrandingManager = (function () {

    // --- LOADING SCREEN LOGIC ---
    function initLoadingScreen() {
        const loader = document.getElementById('loadingScreen');
        const fill = document.getElementById('brandProgressFill');
        const percent = document.getElementById('brandProgressPercent');
        const tipEl = document.getElementById('brandTip');

        if (!loader) return;

        // Tips to cycle
        const tips = [
            'The Rigveda contains 1,028 hymns dedicated to the gods.',
            'Agni, the fire god, is invoked in the very first verse.',
            'Indra is the most praised deity in the Rigveda.',
            'The hymns were composed between 1500-1200 BCE.',
            'Mandala means "circle" or "collection" in Sanskrit.'
        ];

        let progress = 0;
        let tipIndex = 0;

        // Animate Progress
        function updateProgress() {
            // Random increment simulating load
            progress += Math.random() * 5 + 2;
            if (progress > 100) progress = 100;

            if (fill) fill.style.width = progress + '%';
            if (percent) percent.textContent = Math.floor(progress) + '%';

            if (progress < 100) {
                setTimeout(updateProgress, 100 + Math.random() * 200);
            } else {
                // Done
                setTimeout(() => {
                    loader.classList.add('hidden');
                    // Ensure Splash is visible underneath
                    const splash = document.getElementById('splash');
                    if (splash) splash.style.display = 'flex';
                    // Optional: Play splash music via global function if needed
                }, 500);
            }
        }

        // Cycle Tips
        function cycleTips() {
            if (!tipEl) return;
            tipEl.classList.remove('visible');
            setTimeout(() => {
                tipIndex = (tipIndex + 1) % tips.length;
                tipEl.textContent = tips[tipIndex];
                tipEl.classList.add('visible');
            }, 500);
        }

        setTimeout(updateProgress, 500);
        setInterval(cycleTips, 4000);
    }

    // --- UNLOCK SCREEN LOGIC ---
    let onUnlockClose = null;

    function showUnlock(options = {}, callback) {
        const overlay = document.getElementById('mandalaUnlockScreen');
        if (!overlay) {
            if (callback) callback();
            return;
        }

        onUnlockClose = callback;
        overlay.classList.add('active');

        // Optional: Populate dynamic data if you want generic unlock screen
        // For now, HTML is hardcoded for Mandala 1 as requested, 
        // but could be updated via options here.
    }

    function hideUnlock() {
        const overlay = document.getElementById('mandalaUnlockScreen');
        if (overlay) {
            overlay.classList.remove('active');
        }
        if (onUnlockClose) {
            onUnlockClose();
            onUnlockClose = null;
        }
    }

    // --- TUTORIAL HIGHLIGHTS ---
    function highlightUI(elementId, show = true) {
        const el = document.getElementById(elementId);
        if (!el) return;

        if (show) {
            el.classList.add('tutorial-highlight');
        } else {
            el.classList.remove('tutorial-highlight');
        }
    }

    // Auto-init Loading Screen on load
    window.addEventListener('load', initLoadingScreen);

    // Public API
    return {
        showUnlock,
        hideUnlock,
        highlightUI
    };

})();

// Expose globally
window.BrandingManager = BrandingManager;
