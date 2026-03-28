/*
This file: JS for the rigveda-trailers scene.
What this code does: This script runs the Unified Trailer Launcher scene logic, animations, interactions, and playback flow for this intro/trailer screen.
When to use it: Load this JS when you want this exact intro or trailer behavior inside the game or launcher preview.
Use with: The matching rigveda-trailers.asset.css file and the markup from intros_and_trailers/index.html or intro_trailer_assets.js.
*/
const testPage = document.getElementById('testPage');
        const trailerContainer = document.getElementById('trailerContainer');
        const backBtn = document.getElementById('backBtn');
        const status = document.getElementById('status');

        function playTrailer(mode) {
            // Hide test page
            testPage.style.display = 'none';

            // Show back button
            backBtn.classList.remove('hidden');

            // Update status
            status.textContent = `Playing: ${mode}`;
            status.classList.add('playing');

            // Play trailer
            RigvedaTrailers.Manager.play(mode, 'trailerContainer', () => {
                console.log(`${mode} trailer completed!`);
                status.textContent = `${mode} completed! Click to replay or go back.`;
            });
        }

        function stopTrailer() {
            // Stop current trailer
            RigvedaTrailers.stop();

            // Show test page
            testPage.style.display = 'flex';

            // Hide back button
            backBtn.classList.add('hidden');

            // Reset status
            status.textContent = 'Select a trailer to begin';
            status.classList.remove('playing');
        }

        // Keyboard shortcut to go back
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !trailerContainer.classList.contains('hidden')) {
                e.preventDefault();
                stopTrailer();
            }
        });