/*
This file: JS for the character-gallery scene. What this code does: This JS file runs the Character Gallery scene. It builds the character cards, opens the modal, and fills the character bio/details when a gallery item is selected. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching character-gallery.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('character-gallery', target)
*/

const characters = [
            { name: 'Apsara', sanskrit: 'à¤…à¤ªà¥à¤¸à¤°à¤¾', role: 'Celestial Guide', img: 'sprite/apa/apsara_guiding_glow.png', bio: 'A celestial dancer and guide who leads seekers through the divine hymns. She embodies grace, wisdom, and the beauty of the heavens.' },
            { name: 'Gandharva', sanskrit: 'à¤—à¤¨à¥à¤§à¤°à¥à¤µ', role: 'Divine Musician', img: 'sprite/gan/gandharva_Explaining Pose.png', bio: 'A celestial musician who guards the secrets of Soma. His melodies carry the essence of divine knowledge across the realms.' },
            { name: 'Agni', sanskrit: 'à¤…à¤—à¥à¤¨à¤¿', role: 'God of Fire', img: 'sprite/apa/apsara_sad.png', bio: 'The messenger between mortals and gods. Agni transforms offerings into divine nourishment and carries prayers to the heavens.' },
            { name: 'Indra', sanskrit: 'à¤‡à¤¨à¥à¤¦à¥à¤°', role: 'King of Gods', img: 'sprite/gan/gandharva_Reassuring Pose.png', bio: 'The mighty king of the Devas, wielder of the thunderbolt Vajra. He slew the dragon Vritra and released the cosmic waters.' },
            { name: 'Varuna', sanskrit: 'à¤µà¤°à¥à¤£', role: 'Lord of Waters', img: 'sprite/apa/apsara_teaching.png', bio: 'Guardian of cosmic order (Rita) and ruler of the celestial ocean. He sees all and upholds the moral law of the universe.' },
            { name: 'Surya', sanskrit: 'à¤¸à¥‚à¤°à¥à¤¯', role: 'The Sun God', img: 'sprite/gan/gandharva_Talking Pose.png', bio: 'The radiant sun deity who rides across the sky in a golden chariot drawn by seven horses, illuminating all worlds.' }
        ];

        const grid = document.getElementById('grid');
        characters.forEach((char, i) => {
            const card = document.createElement('div');
            card.className = 'character-card';
            card.innerHTML = `
                <div class="card-image">
                    <img src="${char.img}" alt="${char.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%231a1a2a%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%23D4AF37%22 font-size=%2240%22>${char.sanskrit.charAt(0)}</text></svg>'">
                    <div class="card-glow"></div>
                </div>
                <div class="card-info">
                    <div class="card-name">${char.name}</div>
                    <div class="card-sanskrit">${char.sanskrit}</div>
                    <div class="card-role">${char.role}</div>
                </div>
            `;
            card.onclick = () => openModal(i);
            grid.appendChild(card);
        });

        gsap.from('.character-card', { opacity: 0, y: 50, duration: 0.6, stagger: 0.1, ease: 'power2.out' });

        function openModal(index) {
            const char = characters[index];
            document.getElementById('modalImg').src = char.img;
            document.getElementById('modalName').textContent = char.name;
            document.getElementById('modalSanskrit').textContent = char.sanskrit;
            document.getElementById('modalRole').textContent = char.role;
            document.getElementById('modalBio').textContent = char.bio;
            document.getElementById('modal').classList.add('active');
        }

        function closeModal() { document.getElementById('modal').classList.remove('active'); }
        document.getElementById('modal').onclick = (e) => { if (e.target.id === 'modal') closeModal(); };
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

