/*
This file: JS for the dialogue-log scene. What this code does: This JS file runs the Dialogue Log scene. It fills the backlog list, animates the entries, and supports the scrolling dialogue-history style view. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching dialogue-log.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('dialogue-log', target)
*/

const dialogueLog = [
            { speaker: 'narrator', text: 'The ancient temple stands before you, its golden spires reaching toward the heavens...' },
            { speaker: 'apsara', name: 'Apsara', text: 'Welcome, seeker. I am Apsara, your guide through the divine hymns of the Rigveda.', avatar: 'ðŸ’«' },
            { speaker: 'apsara', name: 'Apsara', text: 'These sacred verses have been passed down through countless generations.', sanskrit: 'à¤‹à¤—à¥à¤µà¥‡à¤¦à¤ƒ' },
            { speaker: 'gandharva', name: 'Gandharva', text: 'And I am Gandharva, celestial musician and keeper of sacred knowledge.', avatar: 'ðŸŽµ' },
            { divider: 'Mandala I - Hymn 1' },
            { speaker: 'narrator', text: 'The first hymn begins with an invocation to Agni, the god of fire...' },
            { speaker: 'apsara', name: 'Apsara', text: 'Agni is the messenger between mortals and the divine realm.', sanskrit: 'à¤…à¤—à¥à¤¨à¤¿à¤®à¥€à¤³à¥‡ à¤ªà¥à¤°à¥‹à¤¹à¤¿à¤¤à¤‚' },
            { speaker: 'gandharva', name: 'Gandharva', text: 'Listen carefully, for these words carry the wisdom of the ages.' },
            { speaker: 'apsara', name: 'Apsara', text: '"I praise Agni, the chosen priest, god of the sacrifice..."' },
            { speaker: 'narrator', text: 'The sacred fire crackles, filling the air with divine energy.' },
            { speaker: 'gandharva', name: 'Gandharva', text: 'Do you feel it? The connection between our world and theirs?' }
        ];

        const avatars = {
            apsara: 'ðŸ‘¸',
            gandharva: 'ðŸŽ­',
            narrator: 'ðŸ“œ'
        };

        const log = document.getElementById('log');
        dialogueLog.forEach((entry, i) => {
            if (entry.divider) {
                log.innerHTML += `<div class="divider">${entry.divider}</div>`;
            } else {
                const isNarrator = entry.speaker === 'narrator';
                log.innerHTML += `
                    <div class="log-entry">
                        <div class="entry-avatar ${entry.speaker}">${entry.avatar || avatars[entry.speaker]}</div>
                        <div class="entry-content">
                            <div class="entry-name ${entry.speaker}">${isNarrator ? 'Narrator' : entry.name}</div>
                            <div class="entry-text">${entry.text}</div>
                            ${entry.sanskrit ? `<div class="entry-sanskrit">${entry.sanskrit}</div>` : ''}
                            <button class="jump-btn">Jump to this point</button>
                        </div>
                    </div>
                `;
            }
        });

        gsap.from('.log-entry, .divider', { opacity: 0, y: 20, duration: 0.4, stagger: 0.05 });

        window.addEventListener('scroll', () => {
            document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 300);
        });

