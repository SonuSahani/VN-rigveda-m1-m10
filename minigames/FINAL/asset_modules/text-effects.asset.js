/*
This file: JS for the text-effects scene. What this code does: This JS file runs the Text Effects scene. It animates the demo text using multiple GSAP-based effects like fade, letter-by-letter, wave, glitch, scale, blur, split, glow, scramble, and Sanskrit mode. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching text-effects.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('text-effects', target)
*/

gsap.registerPlugin(TextPlugin);
        const textEl = document.getElementById('text');
        const originalText = 'RIGVEDA';
        const sanskritText = 'à¤‹à¤—à¥à¤µà¥‡à¤¦';

        function splitText(text) {
            textEl.innerHTML = text.split('').map(c => `<span>${c}</span>`).join('');
            return textEl.querySelectorAll('span');
        }

        function effect(type) {
            gsap.killTweensOf(textEl);
            gsap.killTweensOf(textEl.querySelectorAll('span'));
            textEl.classList.remove('sanskrit');

            switch (type) {
                case 'fadeIn':
                    textEl.textContent = originalText;
                    gsap.fromTo(textEl, { opacity: 0 }, { opacity: 1, duration: 1.5, ease: 'power2.out' });
                    break;

                case 'letterByLetter':
                    const letters = splitText(originalText);
                    gsap.fromTo(letters, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(1.5)' });
                    break;

                case 'wave':
                    const waveLetters = splitText(originalText);
                    gsap.fromTo(waveLetters, { y: 0 }, { y: -30, duration: 0.3, stagger: { each: 0.05, repeat: -1, yoyo: true }, ease: 'sine.inOut' });
                    break;

                case 'glitch':
                    textEl.textContent = originalText;
                    const glitchTl = gsap.timeline({ repeat: 3 });
                    for (let i = 0; i < 6; i++) {
                        glitchTl.to(textEl, { x: (Math.random() - 0.5) * 20, skewX: (Math.random() - 0.5) * 10, filter: `hue-rotate(${Math.random() * 360}deg)`, duration: 0.05 });
                    }
                    glitchTl.to(textEl, { x: 0, skewX: 0, filter: 'none', duration: 0.1 });
                    break;

                case 'scale':
                    const scaleLetters = splitText(originalText);
                    gsap.fromTo(scaleLetters, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'elastic.out(1, 0.5)' });
                    break;

                case 'blur':
                    textEl.textContent = originalText;
                    gsap.fromTo(textEl, { filter: 'blur(20px)', opacity: 0 }, { filter: 'blur(0px)', opacity: 1, duration: 1.5, ease: 'power2.out' });
                    break;

                case 'split':
                    const splitLetters = splitText(originalText);
                    const half = Math.floor(splitLetters.length / 2);
                    gsap.fromTo(Array.from(splitLetters).slice(0, half), { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.05 });
                    gsap.fromTo(Array.from(splitLetters).slice(half), { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.05 });
                    break;

                case 'glow':
                    textEl.textContent = originalText;
                    gsap.to(textEl, { textShadow: '0 0 40px rgba(212,175,55,1), 0 0 80px rgba(212,175,55,0.5)', duration: 0.5, repeat: -1, yoyo: true });
                    break;

                case 'scramble':
                    textEl.textContent = '';
                    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
                    let current = '';
                    let i = 0;
                    const scrambleInterval = setInterval(() => {
                        current = originalText.split('').map((c, idx) => idx < i ? c : chars[Math.floor(Math.random() * 26)]).join('');
                        textEl.textContent = current;
                        if (Math.random() > 0.7) i++;
                        if (i > originalText.length) { clearInterval(scrambleInterval); textEl.textContent = originalText; }
                    }, 50);
                    break;

                case 'sanskrit':
                    textEl.classList.add('sanskrit');
                    textEl.textContent = sanskritText;
                    gsap.fromTo(textEl, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 1.5, ease: 'power3.out' });
                    gsap.to(textEl, { textShadow: '0 0 60px rgba(212,175,55,0.8)', duration: 1 });
                    break;
            }
        }

        effect('fadeIn');

