/*
This file: JS for the scene-transitions scene. What this code does: This JS file runs the Scene Transitions demo. It plays full-screen transitions like fade, wipe, circle iris, blinds, flash, and divine light over the sample scene. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching scene-transitions.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('scene-transitions', target)
*/

let current = 'A';
        const blindsBox = document.getElementById('blindsBox');
        for (let i = 0; i < 12; i++) { const b = document.createElement('div'); b.className = 'blind'; blindsBox.appendChild(b); }

        function swap() {
            current = current === 'A' ? 'B' : 'A';
            document.getElementById('scene').style.background = current === 'A' ? '#0a0a15' : '#150a0a';
            document.getElementById('label').textContent = 'Scene ' + current;
        }

        function play(type) {
            const tl = gsap.timeline();
            if (type === 'fade') {
                tl.to('#fade', { opacity: 1, duration: 0.5 }).call(swap).to('#fade', { opacity: 0, duration: 0.5 });
            } else if (type === 'wipe') {
                tl.to('#wipe', { x: '0%', duration: 0.5 }).call(swap).to('#wipe', { x: '100%', duration: 0.5 }).set('#wipe', { x: '-100%' });
            } else if (type === 'circle') {
                tl.to('#circle', { clipPath: 'circle(150% at 50% 50%)', duration: 0.6 }).call(swap)
                    .to('#circle', { clipPath: 'circle(0% at 50% 50%)', duration: 0.6 });
            } else if (type === 'blinds') {
                const blinds = document.querySelectorAll('.blind');
                tl.to(blinds, { scaleY: 1, duration: 0.3, stagger: 0.02 }).call(swap)
                    .to(blinds, { scaleY: 0, duration: 0.3, stagger: 0.02, transformOrigin: 'bottom' })
                    .set(blinds, { transformOrigin: 'top' });
            } else if (type === 'flash') {
                tl.to('#flash', { opacity: 1, duration: 0.1 }).call(swap).to('#flash', { opacity: 0, duration: 0.4 });
            } else if (type === 'divine') {
                tl.to('#divine', { opacity: 1, duration: 0.6 }).call(swap).to('#divine', { opacity: 0, duration: 0.8 });
            }
        }

