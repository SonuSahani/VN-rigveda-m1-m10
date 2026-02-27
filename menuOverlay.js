// menuOverlay.js - Comprehensive Visual Novel Menu System
(function () {
  // Use existing overlay or create new one
  // Use existing overlay or create new one
  let overlay = document.getElementById('vnOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'vnOverlay';
    document.body.appendChild(overlay);
  }

  // Main panel
  const panel = document.createElement('div');
  panel.id = 'vnPanel';

  // Title
  const title = document.createElement('h2');
  title.id = 'vnTitle';
  title.textContent = 'Ṛta’s Whisper';

  // Button grid
  const btnGrid = document.createElement('div');
  btnGrid.id = 'vnBtnGrid';
  btnGrid.style.display = 'grid';
  btnGrid.style.gap = '12px';

  // Main menu buttons - Organized into categories
  const mainButtons = [
    { label: '▶ Resume', action: () => hideVNOverlay() },
    { label: '💾 Save / Load', action: () => showSaveLoadCategory() },
    { label: '📚 Extras', action: () => showExtrasCategory() },
    { label: '⚙️ Settings', action: () => showSettingsCategory() },
    { label: '🌌 Mandala Menu', action: () => { if (window.showMenu) window.showMenu(); hideVNOverlay(); } }
  ];

  // Create main buttons
  mainButtons.forEach(btn => {
    const el = document.createElement('button');
    el.className = 'btn';
    el.textContent = btn.label;
    el.style.width = '100%';
    el.onclick = btn.action;
    btnGrid.appendChild(el);
  });

  // === CATEGORY: Save/Load ===
  const saveLoadCategory = document.createElement('div');
  saveLoadCategory.id = 'vnSaveLoadCategory';
  saveLoadCategory.style.display = 'none';
  saveLoadCategory.innerHTML = `
    <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">💾 Save / Load</h3>
    <div style="display:grid;gap:10px">
      <button class="btn" id="catSaveBtn">💾 Save Game</button>
      <button class="btn" id="catLoadBtn">📂 Load Game</button>
      <button class="btn" id="catContinueBtn">⏩ Continue (Autosave)</button>
      <button class="btn" id="catBackFromSaveLoad">← Back</button>
    </div>
  `;

  // === CATEGORY: Extras ===
  const extrasCategory = document.createElement('div');
  extrasCategory.id = 'vnExtrasCategory';
  extrasCategory.style.display = 'none';
  extrasCategory.innerHTML = `
    <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">📚 Extras</h3>
    <div style="display:grid;gap:10px">
      <button class="btn" id="catLearningBtn">📖 Vidyā (Knowledge) →</button>
      <button class="btn" id="catActivitiesBtn">🎮 Krīḍā (Play) →</button>
      <button class="btn" id="catStoryBtn">📜 Kathā (Story) →</button>
      <button class="btn" id="catCollectionBtn">🏆 Saṅgraha (Collection) →</button>
      <button class="btn" id="catBackFromExtras">← Back</button>
    </div>
  `;

  // === SUB-CATEGORY: Vidyā (Knowledge) ===
  // All educational and learning features related to Vedic wisdom
  const learningCategory = document.createElement('div');
  learningCategory.id = 'vnLearningCategory';
  learningCategory.style.display = 'none';
  learningCategory.innerHTML = `
    <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">📖 Vidyā — Knowledge</h3>
    <p style="text-align:center;font-size:12px;opacity:0.7;margin-bottom:15px">Learn about Vedic deities, concepts, and wisdom</p>
    <div style="display:grid;gap:10px">
      <button class="btn" id="catEncyclopediaBtn">🕉️ Deity Encyclopedia</button>
      <button class="btn" id="catGlossaryBtn">📚 Vedic Glossary</button>
      <button class="btn" id="catQuizBtn">📝 Knowledge Quiz</button>
      <button class="btn" id="catArchiveBtn">👤 Vyasa's Chronicle</button>
      <button class="btn" id="catBackFromLearning">← Back</button>
    </div>
  `;

  // === SUB-CATEGORY: Krīḍā (Play) ===
  // All games, challenges, and interactive activities
  const activitiesCategory = document.createElement('div');
  activitiesCategory.id = 'vnActivitiesCategory';
  activitiesCategory.style.display = 'none';
  activitiesCategory.innerHTML = `
    <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">🎮 Krīḍā — Play</h3>
    <p style="text-align:center;font-size:12px;opacity:0.7;margin-bottom:15px">Mini-games and challenges to test your skills</p>
    <div style="display:grid;gap:10px">
      <button class="btn" id="catMiniGamesBtn">🎵 Music Mini-Games</button>
      <button class="btn" id="catTrialsBtn">⚔️ Character Trials</button>
      <button class="btn" id="catBackFromActivities">← Back</button>
    </div>
  `;

  // === SUB-CATEGORY: Kathā (Story) ===
  // All story, narrative, and dialogue features
  const storyCategory = document.createElement('div');
  storyCategory.id = 'vnStoryCategory';
  storyCategory.style.display = 'none';
  storyCategory.innerHTML = `
    <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">📜 Kathā — Story</h3>
    <p style="text-align:center;font-size:12px;opacity:0.7;margin-bottom:15px">Revisit scenes, dialogues, and story moments</p>
    <div style="display:grid;gap:10px">
      <button class="btn" id="catTheaterBtn">🎬 Story Theater</button>
      <button class="btn" id="catRecapBtn">📖 Story Recap</button>
      <button class="btn" id="catDebateLogBtn">🗣️ Debate Log</button>
      <button class="btn" id="catBookmarksBtn">🔖 My Bookmarks</button>
      <button class="btn" id="catBackFromStory">← Back</button>
    </div>
  `;

  // === SUB-CATEGORY: Saṅgraha (Collection) ===
  // Progress, achievements, gallery, and collectibles
  const collectionCategory = document.createElement('div');
  collectionCategory.id = 'vnCollectionCategory';
  collectionCategory.style.display = 'none';
  collectionCategory.innerHTML = `
    <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">🏆 Saṅgraha — Collection</h3>
    <p style="text-align:center;font-size:12px;opacity:0.7;margin-bottom:15px">Track your progress and achievements</p>
    <div style="display:grid;gap:10px">
      <button class="btn" id="catProgressBtn">📋 Mandala Progress</button>
      <button class="btn" id="catGalleryBtn">🎨 Gallery</button>
      <button class="btn" id="catAchievementsBtn">🏆 Achievements</button>
      <button class="btn" id="catBlessingsBtn">✨ Blessings</button>
      <button class="btn" id="catStatsBtn">📊 Reading Stats</button>
      <button class="btn" id="catScreenshotBtn">📸 Screenshot Mode</button>
      <button class="btn" id="catBackFromCollection">← Back</button>
    </div>
  `;



  // === CATEGORY: Settings ===
  const settingsCategory = document.createElement('div');
  settingsCategory.id = 'vnSettingsCategory';
  settingsCategory.style.display = 'none';
  settingsCategory.innerHTML = `
    <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">⚙️ Settings</h3>
    <div style="display:grid;gap:10px">
      <button class="btn" id="catGameSettingsBtn">🎮 Game Settings</button>
      <button class="btn" id="catAccessibilityBtn">♿ Accessibility</button>
      <button class="btn" id="catBackFromSettings">← Back</button>
    </div>
  `;

  // Settings panel
  const settingsPanel = document.createElement('div');
  settingsPanel.id = 'vnSettingsPanel';
  settingsPanel.style.display = 'none';

  const settingsTitle = document.createElement('h3');
  settingsTitle.textContent = 'Settings';
  settingsTitle.style.cssText = `text-align: center; color: #ffd700; margin: 0 0 20px; font-size: 1.4rem;`;

  const settingsContent = document.createElement('div');
  settingsContent.innerHTML = `
    <div class="settings-group">
      <h4>Text Settings</h4>
      <div class="settings-row">
        <span>Text Speed</span>
        <input type="range" class="slider" id="textSpeedSlider" min="10" max="100" value="35">
      </div>
      <div class="settings-row">
        <span>Auto Play Speed</span>
        <input type="range" class="slider" id="autoPlaySlider" min="500" max="3000" value="1500">
      </div>
    </div>
    
    <div class="settings-group">
      <h4>Audio Settings</h4>
      <div class="settings-row">
        <span>BGM Volume</span>
        <input type="range" class="slider" id="bgmVolumeSlider" min="0" max="100" value="70">
      </div>
      <div class="settings-row">
        <span>SFX Volume</span>
        <input type="range" class="slider" id="sfxVolumeSlider" min="0" max="100" value="80">
      </div>
      <div class="settings-row">
        <span>Voice Volume</span>
        <input type="range" class="slider" id="voiceVolumeSlider" min="0" max="100" value="90">
      </div>
    </div>
    
    <div class="settings-group">
      <h4>Gameplay Settings</h4>
      <div class="settings-row">
        <span>Auto Advance</span>
        <label class="toggle-switch">
          <input type="checkbox" id="autoAdvanceToggle">
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="settings-row">
        <span>Skip Unread Text</span>
        <label class="toggle-switch">
          <input type="checkbox" id="skipUnreadToggle">
          <span class="toggle-slider"></span>
        </label>
      </div>
    </div>
    
    <div style="text-align: center; margin-top: 20px;">
      <button class="btn" id="applySettingsBtn">Apply Settings</button>
      <button class="btn" id="backFromSettingsBtn" style="margin-left: 10px;">Back</button>
    </div>
  `;

  settingsPanel.appendChild(settingsTitle);
  settingsPanel.appendChild(settingsContent);

  // Save/Load panel
  const saveLoadPanel = document.createElement('div');
  saveLoadPanel.id = 'vnSaveLoadPanel';
  saveLoadPanel.style.display = 'none';

  const saveLoadTitle = document.createElement('h3');
  saveLoadTitle.id = 'saveLoadTitle';
  saveLoadTitle.textContent = 'Save Game';
  saveLoadTitle.style.cssText = `text-align: center; color: #ffd700; margin: 0 0 20px; font-size: 1.4rem;`;

  const saveSlots = document.createElement('div');
  saveSlots.className = 'save-slots';
  saveSlots.id = 'saveSlots';

  const saveLoadControls = document.createElement('div');
  saveLoadControls.style.textAlign = 'center';
  saveLoadControls.style.marginTop = '20px';
  saveLoadControls.innerHTML = `
    <button class="btn" id="backFromSaveLoadBtn">Back</button>
  `;

  // File operations container
  const fileOps = document.createElement('div');
  fileOps.style.marginTop = '20px';
  fileOps.style.paddingTop = '15px';
  fileOps.style.borderTop = '1px solid rgba(255,255,255,0.1)';
  fileOps.innerHTML = `
    <h4 style="margin:0 0 10px;color:#ffd700">File Operations</h4>
    <div style="display:flex;gap:10px;justify-content:center">
        <button class="btn" id="exportSaveBtn" title="Download Save File">⬇ Download</button>
        <button class="btn" id="importSaveBtn" title="Upload Save File">⬆ Upload</button>
    </div>
    <input type="file" id="saveFileInput" accept=".json" style="display:none">
  `;

  saveLoadPanel.appendChild(saveLoadTitle);
  saveLoadPanel.appendChild(saveSlots);
  saveLoadPanel.appendChild(fileOps);
  saveLoadPanel.appendChild(saveLoadControls);

  // Gallery panel
  const galleryPanel = document.createElement('div');
  galleryPanel.id = 'vnGalleryPanel';
  galleryPanel.style.display = 'none';

  const galleryTitle = document.createElement('h3');
  galleryTitle.textContent = 'Gallery';
  galleryTitle.style.cssText = `text-align: center; color: #ffd700; margin: 0 0 20px; font-size: 1.4rem;`;

  const galleryGrid = document.createElement('div');
  galleryGrid.className = 'gallery-grid';
  galleryGrid.id = 'galleryGrid';

  const galleryControls = document.createElement('div');
  galleryControls.style.textAlign = 'center';
  galleryControls.style.marginTop = '20px';
  galleryControls.innerHTML = `
    <button class="btn" id="backFromGalleryBtn">Back</button>
  `;

  galleryPanel.appendChild(galleryTitle);
  galleryPanel.appendChild(galleryGrid);
  galleryPanel.appendChild(galleryControls);

  // Achievements panel
  const achievementsPanel = document.createElement('div');
  achievementsPanel.id = 'vnAchievementsPanel';
  achievementsPanel.style.display = 'none';

  const achievementsTitle = document.createElement('h3');
  achievementsTitle.textContent = 'Achievements';
  achievementsTitle.style.cssText = `text-align: center; color: #ffd700; margin: 0 0 20px; font-size: 1.4rem;`;

  const achievementList = document.createElement('div');
  achievementList.className = 'achievement-list';
  achievementList.id = 'achievementList';

  const achievementsControls = document.createElement('div');
  achievementsControls.style.textAlign = 'center';
  achievementsControls.style.marginTop = '20px';
  achievementsControls.innerHTML = `
    <button class="btn" id="backFromAchievementsBtn">Back</button>
  `;

  achievementsPanel.appendChild(achievementsTitle);
  achievementsPanel.appendChild(achievementList);
  achievementsPanel.appendChild(achievementsControls);

  // Debate Log panel
  const debateLogPanel = document.createElement('div');
  debateLogPanel.id = 'vnDebateLogPanel';
  debateLogPanel.style.display = 'none';

  const debateLogTitle = document.createElement('h3');
  debateLogTitle.textContent = 'Debate Log';
  debateLogTitle.style.cssText = `text-align: center; color: #ffd700; margin: 0 0 20px; font-size: 1.4rem;`;

  const debateLogList = document.createElement('div');
  debateLogList.id = 'debateLogList';
  debateLogList.style.display = 'grid';
  debateLogList.style.gap = '10px';

  const debateLogControls = document.createElement('div');
  debateLogControls.style.textAlign = 'center';
  debateLogControls.style.marginTop = '20px';
  debateLogControls.innerHTML = `
    <button class="btn" id="backFromDebateLogBtn">Back</button>
  `;

  debateLogPanel.appendChild(debateLogTitle);
  debateLogPanel.appendChild(debateLogList);
  debateLogPanel.appendChild(debateLogControls);

  // Assemble panels
  panel.appendChild(title);
  panel.appendChild(btnGrid);
  panel.appendChild(saveLoadCategory);
  panel.appendChild(extrasCategory);
  panel.appendChild(learningCategory);
  panel.appendChild(activitiesCategory);
  panel.appendChild(storyCategory);
  panel.appendChild(collectionCategory);
  panel.appendChild(settingsCategory);
  panel.appendChild(settingsPanel);
  panel.appendChild(saveLoadPanel);
  panel.appendChild(galleryPanel);
  panel.appendChild(achievementsPanel);
  panel.appendChild(debateLogPanel);

  // Clear existing overlay content and append panel
  overlay.innerHTML = '';
  overlay.appendChild(panel);

  // Ensure overlay is in the body (move it from stage if needed)
  if (overlay.parentNode && overlay.parentNode !== document.body) {
    overlay.parentNode.removeChild(overlay);
  }
  if (!overlay.parentNode) {
    document.body.appendChild(overlay);
  }

  // Wire up category button handlers
  setTimeout(() => {
    // Save/Load Category
    document.getElementById('catSaveBtn').onclick = () => showSaveMenu();
    document.getElementById('catLoadBtn').onclick = () => showLoadMenu();
    document.getElementById('catContinueBtn').onclick = () => {
      if (window.loadAuto && window.loadAuto()) {
        if (window.updateHUD) window.updateHUD();
        if (window.enterScene && window.state && window.state.currentScene) {
          window.enterScene(window.state.currentScene, window.state.step || 0);
        }
        if (window.toastMsg) window.toastMsg('Loaded from autosave', 2000);
        hideVNOverlay();
      } else { alert('No autosave found'); }
    };
    document.getElementById('catBackFromSaveLoad').onclick = () => goBack();

    // Extras Category - Sub-menus
    document.getElementById('catLearningBtn').onclick = () => showLearningCategory();
    document.getElementById('catActivitiesBtn').onclick = () => showActivitiesCategory();
    document.getElementById('catStoryBtn').onclick = () => showStoryCategory();
    document.getElementById('catCollectionBtn').onclick = () => showCollectionCategory();
    document.getElementById('catBackFromExtras').onclick = () => goBack();

    // Vidyā (Knowledge) Sub-category
    document.getElementById('catEncyclopediaBtn').onclick = () => { window.showDeityEncyclopedia(); hideVNOverlay(); };
    document.getElementById('catGlossaryBtn').onclick = () => { window.showGlossary(); hideVNOverlay(); };
    document.getElementById('catQuizBtn').onclick = () => { window.startQuiz(); hideVNOverlay(); };
    document.getElementById('catArchiveBtn').onclick = () => showArchive();
    document.getElementById('catBackFromLearning').onclick = () => goBack();

    // Krīḍā (Play) Sub-category
    document.getElementById('catMiniGamesBtn').onclick = () => { window.showMiniGames(); hideVNOverlay(); };
    document.getElementById('catTrialsBtn').onclick = () => showTrials();
    document.getElementById('catBackFromActivities').onclick = () => goBack();

    // Kathā (Story) Sub-category
    document.getElementById('catTheaterBtn').onclick = () => showTheater();
    document.getElementById('catRecapBtn').onclick = () => showRecap();
    document.getElementById('catDebateLogBtn').onclick = () => showDebateLog();
    document.getElementById('catBookmarksBtn').onclick = () => { window.showBookmarks(); hideVNOverlay(); };
    document.getElementById('catBackFromStory').onclick = () => goBack();

    // Saṅgraha (Collection) Sub-category
    document.getElementById('catProgressBtn').onclick = () => showProgress();
    document.getElementById('catGalleryBtn').onclick = () => showGallery();
    document.getElementById('catAchievementsBtn').onclick = () => showAchievements();
    document.getElementById('catBlessingsBtn').onclick = () => showBlessings();
    document.getElementById('catStatsBtn').onclick = () => showStats();
    document.getElementById('catScreenshotBtn').onclick = () => { window.toggleScreenshotMode(); hideVNOverlay(); };
    document.getElementById('catBackFromCollection').onclick = () => goBack();

    // Settings Category
    document.getElementById('catGameSettingsBtn').onclick = () => showSettings();
    document.getElementById('catAccessibilityBtn').onclick = () => showAccessibility();
    document.getElementById('catBackFromSettings').onclick = () => goBack();
  }, 100);

  // Menu state
  let currentPanel = 'main';
  let navigationHistory = []; // Track navigation for proper back functionality

  // Go back to previous panel in history
  function goBack() {
    if (navigationHistory.length > 0) {
      const previousPanel = navigationHistory.pop();
      navigateToPanel(previousPanel, false); // false = don't add to history
    } else {
      showMainPanel();
    }
  }

  // Navigate to a panel, optionally adding current to history
  function navigateToPanel(panelName, addToHistory = true) {
    if (addToHistory && currentPanel !== 'main') {
      navigationHistory.push(currentPanel);
    }

    switch (panelName) {
      case 'main': showMainPanel(); break;
      case 'saveLoadCat': showSaveLoadCategoryDirect(); break;
      case 'extrasCat': showExtrasCategoryDirect(); break;
      case 'learningCat': showLearningCategoryDirect(); break;
      case 'activitiesCat': showActivitiesCategoryDirect(); break;
      case 'storyCat': showStoryCategoryDirect(); break;
      case 'collectionCat': showCollectionCategoryDirect(); break;
      case 'settingsCat': showSettingsCategoryDirect(); break;
      default: showMainPanel();
    }
  }

  // Functions to show/hide the overlay
  window.showVNOverlay = () => {
    console.log('showVNOverlay called', overlay);
    if (!overlay) {
      console.error('Overlay element not found!');
      return;
    }
    overlay.style.display = 'flex';
    overlay.style.visibility = 'visible';
    overlay.style.opacity = '1';
    navigationHistory = []; // Reset history when opening
    showMainPanel();
    console.log('Overlay should now be visible');
  };

  window.hideVNOverlay = () => {
    if (overlay) {
      overlay.style.display = 'none';
      navigationHistory = []; // Reset history when closing
    }
  };

  // Panel navigation functions (direct versions that don't modify history)
  function showMainPanel() {
    currentPanel = 'main';
    navigationHistory = []; // Reset when going to main
    hideAllPanels();
    btnGrid.style.display = 'grid';
  }

  // Category navigation with history tracking
  function showSaveLoadCategory() {
    if (currentPanel !== 'main') navigationHistory.push(currentPanel);
    showSaveLoadCategoryDirect();
  }
  function showSaveLoadCategoryDirect() {
    currentPanel = 'saveLoadCat';
    hideAllPanels();
    saveLoadCategory.style.display = 'block';
  }

  function showExtrasCategory() {
    if (currentPanel !== 'main') navigationHistory.push(currentPanel);
    showExtrasCategoryDirect();
  }
  function showExtrasCategoryDirect() {
    currentPanel = 'extrasCat';
    hideAllPanels();
    extrasCategory.style.display = 'block';
  }

  function showLearningCategory() {
    navigationHistory.push(currentPanel);
    showLearningCategoryDirect();
  }
  function showLearningCategoryDirect() {
    currentPanel = 'learningCat';
    hideAllPanels();
    learningCategory.style.display = 'block';
  }

  function showActivitiesCategory() {
    navigationHistory.push(currentPanel);
    showActivitiesCategoryDirect();
  }
  function showActivitiesCategoryDirect() {
    currentPanel = 'activitiesCat';
    hideAllPanels();
    activitiesCategory.style.display = 'block';
  }

  function showStoryCategory() {
    navigationHistory.push(currentPanel);
    showStoryCategoryDirect();
  }
  function showStoryCategoryDirect() {
    currentPanel = 'storyCat';
    hideAllPanels();
    storyCategory.style.display = 'block';
  }

  function showCollectionCategory() {
    navigationHistory.push(currentPanel);
    showCollectionCategoryDirect();
  }
  function showCollectionCategoryDirect() {
    currentPanel = 'collectionCat';
    hideAllPanels();
    collectionCategory.style.display = 'block';
  }

  function showSettingsCategory() {
    if (currentPanel !== 'main') navigationHistory.push(currentPanel);
    showSettingsCategoryDirect();
  }
  function showSettingsCategoryDirect() {
    currentPanel = 'settingsCat';
    hideAllPanels();
    settingsCategory.style.display = 'block';
  }

  function showSettings() {
    navigationHistory.push(currentPanel);
    currentPanel = 'settings';
    hideAllPanels();
    settingsPanel.style.display = 'block';

    // Load current settings
    if (window.state && window.state.settings) {
      document.getElementById('textSpeedSlider').value = window.state.settings.textSpeed;
      document.getElementById('autoPlaySlider').value = window.state.settings.autoPlaySpeed;
      document.getElementById('bgmVolumeSlider').value = window.state.settings.bgmVolume;
      document.getElementById('sfxVolumeSlider').value = window.state.settings.sfxVolume;
      document.getElementById('voiceVolumeSlider').value = window.state.settings.voiceVolume;
      document.getElementById('autoAdvanceToggle').checked = window.state.settings.autoAdvance;
      document.getElementById('skipUnreadToggle').checked = window.state.settings.skipUnread;
    }
  }

  function showSaveMenu() {
    navigationHistory.push(currentPanel);
    currentPanel = 'save';
    document.getElementById('saveLoadTitle').textContent = 'Save Game';
    hideAllPanels();
    saveLoadPanel.style.display = 'block';
    populateSaveSlots(true);
  }

  function showLoadMenu() {
    navigationHistory.push(currentPanel);
    currentPanel = 'load';
    document.getElementById('saveLoadTitle').textContent = 'Load Game';
    hideAllPanels();
    saveLoadPanel.style.display = 'block';
    populateSaveSlots(false);
  }

  function showGallery() {
    navigationHistory.push(currentPanel);
    currentPanel = 'gallery';
    hideAllPanels();
    galleryPanel.style.display = 'block';
    populateGallery();
  }

  function showAchievements() {
    navigationHistory.push(currentPanel);
    currentPanel = 'achievements';
    hideAllPanels();
    achievementsPanel.style.display = 'block';
    populateAchievements();
  }

  function showDebateLog() {
    navigationHistory.push(currentPanel);
    currentPanel = 'debateLog';
    hideAllPanels();
    const debateLogPanel = document.getElementById('vnDebateLogPanel');
    if (debateLogPanel) debateLogPanel.style.display = 'block';
    populateDebateLog();
  }

  // Populate save slots
  function populateSaveSlots(isSave) {
    const slotsContainer = document.getElementById('saveSlots');
    slotsContainer.innerHTML = '';

    for (let i = 1; i <= 6; i++) {
      const slot = document.createElement('div');
      slot.className = 'save-slot';

      const saveData = localStorage.getItem(`rta_save_slot_${i}`);

      if (saveData) {
        const data = JSON.parse(saveData);
        slot.innerHTML = `
          <div class="save-slot-title">Slot ${i}</div>
          <div class="save-slot-info">
            ${data.currentScene || 'Unknown Scene'}<br>
            Mandala: ${data.mandala || 0}<br>
            ${new Date(data.timestamp || Date.now()).toLocaleString()}
          </div>
        `;
      } else {
        slot.innerHTML = `
          <div class="save-slot-title">Slot ${i}</div>
          <div class="save-slot-info">Empty</div>
        `;
      }

      slot.onclick = () => {
        if (isSave) {
          if (window.doSaveToSlot) {
            window.doSaveToSlot(i);
          } else {
            console.error('doSaveToSlot function not available');
          }
        } else {
          if (window.doLoadFromSlot) {
            window.doLoadFromSlot(i);
          } else {
            console.error('doLoadFromSlot function not available');
          }
        }
      };

      slotsContainer.appendChild(slot);
    }
  }

  // Populate gallery
  function populateGallery() {
    const galleryContainer = document.getElementById('galleryGrid');
    galleryContainer.innerHTML = '';

    // Sample gallery items - in a real game, these would be actual images
    const galleryItems = [
      { id: 'intro', title: 'The Beginning', unlocked: true },
      { id: 'apsara', title: 'Apsara Appears', unlocked: false },
      { id: 'gandharva', title: 'Gandharva Appears', unlocked: false },
      { id: 'agni', title: 'Realm of Agni', unlocked: false },
      { id: 'ritual', title: 'Sacred Ritual', unlocked: false },
      { id: 'puzzle', title: 'Mantra Puzzle', unlocked: false }
    ];

    // Check unlocked CGs from game state
    if (window.state && window.state.unlockedCGs) {
      galleryItems.forEach(item => {
        if (window.state.unlockedCGs.includes(item.id)) {
          item.unlocked = true;
        }
      });
    }

    galleryItems.forEach(item => {
      const galleryItem = document.createElement('div');
      galleryItem.className = 'gallery-item';

      if (item.unlocked) {
        galleryItem.innerHTML = `<img src="gallery/${item.id}.jpg" alt="${item.title}">`;
      } else {
        galleryItem.className += ' locked';
        galleryItem.innerHTML = '🔒 Locked';
      }

      galleryContainer.appendChild(galleryItem);
    });
  }

  // Populate achievements
  function populateAchievements() {
    const achievementsContainer = document.getElementById('achievementList');
    achievementsContainer.innerHTML = '';

    if (window.state && window.state.achievements) {
      Object.entries(window.state.achievements).forEach(([id, achievement]) => {
        const achievementEl = document.createElement('div');
        achievementEl.className = 'achievement';

        if (achievement.unlocked) {
          achievementEl.innerHTML = `
            <div class="achievement-icon">🏆</div>
            <div class="achievement-info">
              <div class="achievement-title">${achievement.title}</div>
              <div class="achievement-desc">${achievement.desc}</div>
            </div>
          `;
        } else {
          achievementEl.className += ' locked';
          achievementEl.innerHTML = `
            <div class="achievement-icon">🔒</div>
            <div class="achievement-info">
              <div class="achievement-title">???</div>
              <div class="achievement-desc">???</div>
            </div>
          `;
        }

        achievementsContainer.appendChild(achievementEl);
      });
    }
  }

  function populateDebateLog() {
    const list = document.getElementById('debateLogList');
    if (!list) return;
    list.innerHTML = '';
    let entries = [];
    try {
      const raw = localStorage.getItem('rta_debate_log');
      if (raw) entries = JSON.parse(raw);
    } catch (e) { }
    if (!entries.length) {
      const empty = document.createElement('div');
      empty.style.color = 'rgba(255,255,255,0.7)';
      empty.textContent = 'No debates recorded yet.';
      list.appendChild(empty);
      return;
    }
    entries.slice().reverse().forEach(entry => {
      const item = document.createElement('div');
      item.className = 'save-slot';
      item.innerHTML = `
        <div class="save-slot-title">Hymn ${entry.hymnId} — ${entry.choice}</div>
        <div class="save-slot-info">${new Date(entry.time).toLocaleString()}<br>${entry.line || ''}</div>
      `;
      list.appendChild(item);
    });
  }

  // Event listeners - use event delegation to ensure they work
  function setupEventListeners() {
    // Helper to update state from UI
    const updateStateFromUI = () => {
      if (!window.state || !window.state.settings) return;

      const textSpeedEl = document.getElementById('textSpeedSlider');
      const autoPlayEl = document.getElementById('autoPlaySlider');
      const bgmVolumeEl = document.getElementById('bgmVolumeSlider');
      const sfxVolumeEl = document.getElementById('sfxVolumeSlider');
      const voiceVolumeEl = document.getElementById('voiceVolumeSlider');
      const autoAdvanceEl = document.getElementById('autoAdvanceToggle');
      const skipUnreadEl = document.getElementById('skipUnreadToggle');

      if (textSpeedEl) window.state.settings.textSpeed = parseInt(textSpeedEl.value) || 35;
      if (autoPlayEl) window.state.settings.autoPlaySpeed = parseInt(autoPlayEl.value) || 1500;
      if (bgmVolumeEl) window.state.settings.bgmVolume = parseInt(bgmVolumeEl.value) || 70;
      if (sfxVolumeEl) window.state.settings.sfxVolume = parseInt(sfxVolumeEl.value) || 80;
      if (voiceVolumeEl) window.state.settings.voiceVolume = parseInt(voiceVolumeEl.value) || 90;
      if (autoAdvanceEl) window.state.settings.autoAdvance = autoAdvanceEl.checked;
      if (skipUnreadEl) window.state.settings.skipUnread = skipUnreadEl.checked;

      // Live Audio Update
      if (window.audio && window.audio.setVolumes) {
        window.audio.setVolumes();
      }
    };

    // Attach live listeners to sliders
    ['textSpeedSlider', 'autoPlaySlider', 'bgmVolumeSlider', 'sfxVolumeSlider', 'voiceVolumeSlider'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateStateFromUI); // Live update while dragging
      }
    });

    // Attach change listeners to toggles
    ['autoAdvanceToggle', 'skipUnreadToggle'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', updateStateFromUI);
    });

    const applyBtn = document.getElementById('applySettingsBtn');
    if (applyBtn) {
      applyBtn.onclick = () => {
        updateStateFromUI();
        if (window.saveAuto) window.saveAuto();
        alert('Settings saved!');
        showMainPanel();
      };
    }

    // Back buttons - use goBack for proper hierarchical navigation
    const backBtns = [
      'backFromSettingsBtn', 'backFromSaveLoadBtn',
      'backFromGalleryBtn', 'backFromAchievementsBtn', 'backFromDebateLogBtn'
    ];
    backBtns.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.onclick = goBack;
    });

    // File Export
    const exportBtn = document.getElementById('exportSaveBtn');
    if (exportBtn) {
      exportBtn.onclick = () => {
        try {
          if (!window.state) return alert('No game state to save.');
          const blob = new Blob([JSON.stringify(window.state)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `rigveda_save_${Date.now()}.json`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        } catch (e) { console.error(e); alert('Export failed'); }
      };
    }

    // File Import
    const importBtn = document.getElementById('importSaveBtn');
    const fileInput = document.getElementById('saveFileInput');
    if (importBtn && fileInput) {
      importBtn.onclick = () => fileInput.click();
      fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const data = JSON.parse(ev.target.result);
            if (data && data.currentScene) {
              Object.assign(window.state, data);
              if (window.updateHUD) window.updateHUD();
              if (window.updateHymnInfo) window.updateHymnInfo();
              if (window.updateCodexPanel) window.updateCodexPanel();
              if (window.enterScene) window.enterScene(window.state.currentScene, window.state.step || 0);
              alert('Save file loaded successfully!');
              window.hideVNOverlay();
            } else {
              alert('Invalid save file format.');
            }
          } catch (err) {
            console.error(err);
            alert('Failed to parse save file.');
          }
        };
        reader.readAsText(file);
        fileInput.value = ''; // Reset
      };
    }
  }

  // Setup event listeners after panel is created
  setupEventListeners();

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (overlay.style.display === 'flex') {
        if (currentPanel === 'main') {
          window.hideVNOverlay();
        } else {
          showMainPanel();
        }
      } else {
        window.showVNOverlay();
      }
    }
  });

  // Close on outside click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      if (currentPanel === 'main') {
        window.hideVNOverlay();
      } else {
        showMainPanel();
      }
    }
  });

  // Expose populateSaveSlots for game.js to call after save
  window.populateSaveSlots = populateSaveSlots;

  // Note: doSaveToSlot and doLoadFromSlot are now handled by game.js to ensure consistency
  // and they will call window.populateSaveSlots() to refresh this UI.

  /* ========================================
     BLESSINGS PANEL
     ======================================== */
  function showBlessings() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let blessingsPanel = document.getElementById('vnBlessingsPanel');
    if (!blessingsPanel) {
      blessingsPanel = document.createElement('div');
      blessingsPanel.id = 'vnBlessingsPanel';
      blessingsPanel.innerHTML = `
        <h3 style="text-align:center;color:#ffd700;margin:0 0 20px">✨ Deity Blessings</h3>
        <div id="blessingsList" style="display:grid;gap:12px"></div>
        <div style="text-align:center;margin-top:20px">
          <button class="btn" id="backFromBlessingsBtn">Back</button>
        </div>
      `;
      panel.appendChild(blessingsPanel);
      document.getElementById('backFromBlessingsBtn').onclick = goBack;
    }
    blessingsPanel.style.display = 'block';
    populateBlessings();
  }

  function populateBlessings() {
    const list = document.getElementById('blessingsList');
    if (!list || !window.state || !window.state.blessings) return;
    list.innerHTML = '';

    Object.entries(window.state.blessings).forEach(([id, b]) => {
      const card = document.createElement('div');
      card.className = 'save-slot';
      card.style.opacity = b.unlocked ? '1' : '0.5';
      card.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:2rem">${b.icon}</span>
          <div>
            <div class="save-slot-title">${b.name}</div>
            <div class="save-slot-info">${b.effect}</div>
            <div style="margin-top:5px;font-size:0.75rem;color:${b.active ? '#0f0' : '#888'}">${b.unlocked ? (b.active ? '✓ ACTIVE' : 'Click to Activate') : '🔒 Locked'}</div>
          </div>
        </div>
      `;
      if (b.unlocked) {
        card.onclick = () => {
          window.activateBlessing(id);
          populateBlessings();
        };
      }
      list.appendChild(card);
    });
  }

  /* ========================================
     LORE LIBRARY PANEL
     ======================================== */
  function showLoreLibrary() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let lorePanel = document.getElementById('vnLorePanel');
    if (!lorePanel) {
      lorePanel = document.createElement('div');
      lorePanel.id = 'vnLorePanel';
      lorePanel.innerHTML = `
        <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">🌟 Lore Library</h3>
        <div style="display:flex;gap:8px;justify-content:center;margin-bottom:15px;flex-wrap:wrap">
          <button class="btn" id="loreTabNakshatras">Nakshatras</button>
          <button class="btn" id="loreTabVedas">Vedas</button>
          <button class="btn" id="loreTabDeities">Deities</button>
        </div>
        <div id="loreContent" style="max-height:300px;overflow-y:auto"></div>
        <div style="text-align:center;margin-top:15px">
          <button class="btn" id="backFromLoreBtn">Back</button>
        </div>
      `;
      panel.appendChild(lorePanel);
      document.getElementById('backFromLoreBtn').onclick = goBack;
      document.getElementById('loreTabNakshatras').onclick = () => loadLoreTab('nakshatras');
      document.getElementById('loreTabVedas').onclick = () => loadLoreTab('vedas');
      document.getElementById('loreTabDeities').onclick = () => loadLoreTab('deities');
    }
    lorePanel.style.display = 'block';
    loadLoreTab('nakshatras');
  }

  function loadLoreTab(tab) {
    const content = document.getElementById('loreContent');
    if (!content) return;
    content.innerHTML = '<div style="color:#888;text-align:center">Loading...</div>';

    fetch('lore_data.json')
      .then(r => r.json())
      .then(data => {
        const items = data[tab] || [];
        if (!items.length) {
          content.innerHTML = '<div style="color:#888">No data available.</div>';
          return;
        }
        content.innerHTML = items.map(item => `
          <div class="save-slot" style="margin-bottom:8px">
            <div class="save-slot-title">${item.sanskrit || ''} ${item.name}</div>
            <div class="save-slot-info">${item.description || item.domain || ''}</div>
          </div>
        `).join('');
      })
      .catch(e => {
        content.innerHTML = '<div style="color:#f66">Failed to load data.</div>';
      });
  }

  /* ========================================
     ACCESSIBILITY PANEL
     ======================================== */
  function showAccessibility() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let a11yPanel = document.getElementById('vnA11yPanel');
    if (!a11yPanel) {
      a11yPanel = document.createElement('div');
      a11yPanel.id = 'vnA11yPanel';
      a11yPanel.innerHTML = `
        <h3 style="text-align:center;color:#ffd700;margin:0 0 20px">♿ Accessibility</h3>
        <div class="settings-group">
          <div class="settings-row">
            <span>Dyslexia-Friendly Font</span>
            <label class="toggle-switch">
              <input type="checkbox" id="dyslexiaToggle">
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-row">
            <span>Text-to-Speech</span>
            <label class="toggle-switch">
              <input type="checkbox" id="ttsToggle">
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-row">
            <span>Haptic Feedback</span>
            <label class="toggle-switch">
              <input type="checkbox" id="hapticsToggle" checked>
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="settings-row">
            <span>Color-Blind Mode</span>
            <select id="cbModeSelect" style="background:#222;color:#fff;padding:5px;border:1px solid #555;border-radius:4px">
              <option value="none">None</option>
              <option value="deuteranopia">Deuteranopia (Red-Green)</option>
              <option value="protanopia">Protanopia (Red-Weak)</option>
              <option value="tritanopia">Tritanopia (Blue-Yellow)</option>
            </select>
          </div>
          <div class="settings-row">
            <span>Require Landscape (Mobile)</span>
            <label class="toggle-switch">
              <input type="checkbox" id="landscapeToggle">
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
        <div style="text-align:center;margin-top:20px">
          <button class="btn" id="backFromA11yBtn">Back</button>
        </div>
      `;
      panel.appendChild(a11yPanel);

      document.getElementById('backFromA11yBtn').onclick = goBack;
      document.getElementById('dyslexiaToggle').onchange = (e) => window.toggleDyslexiaFont && window.toggleDyslexiaFont(e.target.checked);
      document.getElementById('ttsToggle').onchange = (e) => window.toggleTTS && window.toggleTTS(e.target.checked);
      document.getElementById('hapticsToggle').onchange = (e) => window.toggleHaptics && window.toggleHaptics(e.target.checked);
      document.getElementById('cbModeSelect').onchange = (e) => window.setColorBlindMode && window.setColorBlindMode(e.target.value);
      document.getElementById('landscapeToggle').onchange = (e) => window.toggleLandscapeMode && window.toggleLandscapeMode(e.target.checked);
    }
    a11yPanel.style.display = 'block';

    // Sync current state
    if (window.state && window.state.accessibility) {
      document.getElementById('dyslexiaToggle').checked = window.state.accessibility.dyslexiaFont;
      document.getElementById('ttsToggle').checked = window.state.accessibility.ttsEnabled;
      document.getElementById('hapticsToggle').checked = window.state.accessibility.hapticsEnabled;
      document.getElementById('cbModeSelect').value = window.state.accessibility.colorBlindMode || 'none';
    }
    // Sync landscape mode
    document.getElementById('landscapeToggle').checked = localStorage.getItem('requireLandscape') === 'true';
  }

  /* ========================================
     VYASA'S CHRONICLE (ARCHIVE)
     ======================================== */
  function showArchive() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let archivePanel = document.getElementById('vnArchivePanel');
    if (!archivePanel) {
      archivePanel = document.createElement('div');
      archivePanel.id = 'vnArchivePanel';
      archivePanel.innerHTML = `
        <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">📖 Vyasa's Chronicle</h3>
        <div id="archiveCharList" style="display:grid;gap:10px;max-height:350px;overflow-y:auto"></div>
        <div style="text-align:center;margin-top:15px">
          <button class="btn" id="backFromArchiveBtn">← Back</button>
        </div>
      `;
      panel.appendChild(archivePanel);
      document.getElementById('backFromArchiveBtn').onclick = goBack;
    }
    archivePanel.style.display = 'block';
    populateArchive();
  }

  function populateArchive() {
    const list = document.getElementById('archiveCharList');
    if (!list) return;
    list.innerHTML = '<div style="color:#888;text-align:center">Loading...</div>';

    fetch('lore_data.json')
      .then(r => r.json())
      .then(data => {
        const chars = data.characters || [];
        list.innerHTML = chars.map(c => `
          <div class="save-slot" style="cursor:pointer" onclick="showCharacterDetail('${c.id}')">
            <div style="display:flex;align-items:center;gap:10px">
              <span style="font-size:1.5rem">${c.element === 'Fire' ? '🔥' : c.element === 'Thunder' ? '⚡' : c.element === 'Water' ? '💧' : c.element === 'Air' ? '🌬️' : '✨'}</span>
              <div>
                <div class="save-slot-title">${c.name}</div>
                <div class="save-slot-info">${c.title}</div>
              </div>
            </div>
          </div>
        `).join('');
      })
      .catch(() => { list.innerHTML = '<div style="color:#f66">Failed to load.</div>'; });
  }

  window.showCharacterDetail = function (id) {
    fetch('lore_data.json')
      .then(r => r.json())
      .then(data => {
        const c = (data.characters || []).find(x => x.id === id);
        if (!c) return;
        const randomLine = c.voiceLines[Math.floor(Math.random() * c.voiceLines.length)];
        const list = document.getElementById('archiveCharList');
        list.innerHTML = `
          <div style="text-align:center">
            <div style="font-size:3rem">${c.element === 'Fire' ? '🔥' : c.element === 'Thunder' ? '⚡' : c.element === 'Water' ? '💧' : c.element === 'Air' ? '🌬️' : '✨'}</div>
            <h3 style="color:#ffd700;margin:10px 0 5px">${c.name}</h3>
            <div style="color:#aaa;font-size:0.9rem">${c.title}</div>
            <div style="color:#888;font-size:0.8rem">${c.sanskrit} • ${c.region}</div>
            <div style="margin:15px 0;padding:10px;background:rgba(0,0,0,0.3);border-radius:8px;font-style:italic;color:#ffd700">"${randomLine}"</div>
            <p style="color:#ccc;font-size:0.9rem;text-align:left">${c.description}</p>
            <button class="btn" onclick="populateArchive()">← Back to List</button>
          </div>
        `;
        if (window.speakText && window.state.accessibility.ttsEnabled) window.speakText(randomLine);
      });
  };

  /* ========================================
     STORY THEATER
     ======================================== */
  function showTheater() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let theaterPanel = document.getElementById('vnTheaterPanel');
    if (!theaterPanel) {
      theaterPanel = document.createElement('div');
      theaterPanel.id = 'vnTheaterPanel';
      theaterPanel.innerHTML = `
        <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">🎬 Story Theater</h3>
        <div id="theaterSceneList" style="display:grid;gap:8px;max-height:350px;overflow-y:auto"></div>
        <div style="text-align:center;margin-top:15px">
          <button class="btn" id="backFromTheaterBtn">← Back</button>
        </div>
      `;
      panel.appendChild(theaterPanel);
      document.getElementById('backFromTheaterBtn').onclick = goBack;
    }
    theaterPanel.style.display = 'block';
    populateTheater();
  }

  function populateTheater() {
    const list = document.getElementById('theaterSceneList');
    if (!list) return;

    // Get visited scenes from game state
    const visited = (window.state && window.state.visitedScenes) || [];
    const scenes = [
      { id: 'intro_cinematic', title: 'The Awakening', mandala: 0 },
      { id: 'mandala1_hymn1_1', title: 'Mandala 1 - Hymn to Agni', mandala: 1 },
      { id: 'mandala2_hymn2_1', title: 'Mandala 2 - Gritsamadas Offering', mandala: 2 },
      { id: 'mandala3_hymn3_1', title: 'Mandala 3 - Vishwamitra', mandala: 3 },
      { id: 'mandala4_hymn4_1', title: 'Mandala 4 - Vamadeva', mandala: 4 },
      { id: 'mandala5_hymn5_1', title: 'Mandala 5 - Atri Clan', mandala: 5 },
      { id: 'mandala6_hymn6_1', title: 'Mandala 6 - Bharadvaja', mandala: 6 },
      { id: 'mandala7_hymn7_1', title: 'Mandala 7 - Vashistha', mandala: 7 },
      { id: 'mandala8_hymn8_1', title: 'Mandala 8 - Kanva', mandala: 8 },
      { id: 'mandala9_hymn9_1', title: 'Mandala 9 - Soma Pavamana', mandala: 9 },
      { id: 'mandala10_hymn10_1', title: 'Mandala 10 - Cosmic Hymns', mandala: 10 }
    ];

    list.innerHTML = scenes.map(s => {
      const unlocked = visited.includes(s.id) || s.id === 'intro_cinematic';
      return `
        <div class="save-slot" style="opacity:${unlocked ? 1 : 0.4};cursor:${unlocked ? 'pointer' : 'default'}" 
             ${unlocked ? `onclick="replayScene('${s.id}')"` : ''}>
          <div class="save-slot-title">${unlocked ? '▶' : '🔒'} ${s.title}</div>
          <div class="save-slot-info">${unlocked ? 'Click to replay' : 'Not yet unlocked'}</div>
        </div>
      `;
    }).join('');
  }

  window.replayScene = function (sceneId) {
    if (window.enterScene) {
      window.enterScene(sceneId, 0);
      hideVNOverlay();
    }
  };

  /* ========================================
     CHARACTER TRIALS
     ======================================== */
  function showTrials() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let trialsPanel = document.getElementById('vnTrialsPanel');
    if (!trialsPanel) {
      trialsPanel = document.createElement('div');
      trialsPanel.id = 'vnTrialsPanel';
      trialsPanel.innerHTML = `
        <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">⚔️ Character Trials</h3>
        <div id="trialsListContent" style="display:grid;gap:10px;max-height:350px;overflow-y:auto"></div>
        <div style="text-align:center;margin-top:15px">
          <button class="btn" id="backFromTrialsBtn">← Back</button>
        </div>
      `;
      panel.appendChild(trialsPanel);
      document.getElementById('backFromTrialsBtn').onclick = goBack;
    }
    trialsPanel.style.display = 'block';
    populateTrials();
  }

  function populateTrials() {
    const list = document.getElementById('trialsListContent');
    if (!list) return;
    list.innerHTML = '<div style="color:#888;text-align:center">Loading...</div>';

    fetch('lore_data.json')
      .then(r => r.json())
      .then(data => {
        const trials = data.trials || [];
        list.innerHTML = trials.map(t => {
          const completed = window.state && window.state.completedTrials && window.state.completedTrials.includes(t.id);
          return `
            <div class="save-slot" style="border-left:3px solid ${completed ? '#0f0' : '#ffd700'}">
              <div class="save-slot-title">${completed ? '✅' : '⚔️'} ${t.title}</div>
              <div class="save-slot-info">${t.description}</div>
              <div style="font-size:0.75rem;color:#ffd700;margin-top:5px">Reward: ${t.reward}</div>
            </div>
          `;
        }).join('');
      })
      .catch(() => { list.innerHTML = '<div style="color:#f66">Failed to load.</div>'; });
  }

  /* ========================================
     MANDALA PROGRESS TRACKER
     ======================================== */
  function showProgress() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let progressPanel = document.getElementById('vnProgressPanel');
    if (!progressPanel) {
      progressPanel = document.createElement('div');
      progressPanel.id = 'vnProgressPanel';
      progressPanel.innerHTML = `
        <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">📋 Mandala Progress</h3>
        <div id="progressGrid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-height:350px;overflow-y:auto"></div>
        <div style="text-align:center;margin-top:15px">
          <button class="btn" id="backFromProgressBtn">← Back</button>
        </div>
      `;
      panel.appendChild(progressPanel);
      document.getElementById('backFromProgressBtn').onclick = goBack;
    }
    progressPanel.style.display = 'block';
    populateProgress();
  }

  function populateProgress() {
    const grid = document.getElementById('progressGrid');
    if (!grid) return;

    // Calculate progress for each mandala
    const mandalaData = [
      { num: 1, hymns: 191 }, { num: 2, hymns: 43 }, { num: 3, hymns: 62 },
      { num: 4, hymns: 58 }, { num: 5, hymns: 87 }, { num: 6, hymns: 75 },
      { num: 7, hymns: 104 }, { num: 8, hymns: 103 }, { num: 9, hymns: 114 }, { num: 10, hymns: 191 }
    ];

    const visited = (window.state && window.state.visitedScenes) || [];

    grid.innerHTML = mandalaData.map(m => {
      // Count UNIQUE hymns, not individual scenes
      // Scene keys look like: mandala1_hymn1_5, mandala2_hymn2_12
      // Extract "mandalaX_hymnY" as the unique hymn identifier
      const uniqueHymns = new Set(
        visited
          .filter(s => s.startsWith(`mandala${m.num}_hymn`))
          .map(s => {
            const parts = s.split('_');
            return parts.slice(0, 2).join('_'); // "mandala1_hymn1"
          })
      );
      const completedHymns = uniqueHymns.size;
      const percent = Math.min(100, Math.round((completedHymns / m.hymns) * 100));
      const color = percent >= 100 ? '#0f0' : percent >= 50 ? '#ffd700' : '#888';

      return `
        <div class="save-slot" style="text-align:center">
          <div style="font-size:1.5rem;color:${color}">${percent >= 100 ? '✅' : '📜'}</div>
          <div class="save-slot-title">Mandala ${m.num}</div>
          <div style="background:#333;border-radius:4px;height:8px;margin:8px 0;overflow:hidden">
            <div style="background:${color};width:${percent}%;height:100%"></div>
          </div>
          <div class="save-slot-info">${completedHymns}/${m.hymns} hymns (${percent}%)</div>
        </div>
      `;
    }).join('');
  }

  function hideAllPanels() {
    btnGrid.style.display = 'none';
    // Hide category panels
    saveLoadCategory.style.display = 'none';
    extrasCategory.style.display = 'none';
    learningCategory.style.display = 'none';
    activitiesCategory.style.display = 'none';
    storyCategory.style.display = 'none';
    collectionCategory.style.display = 'none';
    settingsCategory.style.display = 'none';
    // Hide content panels
    settingsPanel.style.display = 'none';
    saveLoadPanel.style.display = 'none';
    galleryPanel.style.display = 'none';
    achievementsPanel.style.display = 'none';
    const debatePnl = document.getElementById('vnDebateLogPanel');
    if (debatePnl) debatePnl.style.display = 'none';
    const blessingsPnl = document.getElementById('vnBlessingsPanel');
    if (blessingsPnl) blessingsPnl.style.display = 'none';
    const lorePnl = document.getElementById('vnLorePanel');
    if (lorePnl) lorePnl.style.display = 'none';
    const a11yPnl = document.getElementById('vnA11yPanel');
    if (a11yPnl) a11yPnl.style.display = 'none';
    const archivePnl = document.getElementById('vnArchivePanel');
    if (archivePnl) archivePnl.style.display = 'none';
    const theaterPnl = document.getElementById('vnTheaterPanel');
    if (theaterPnl) theaterPnl.style.display = 'none';
    const trialsPnl = document.getElementById('vnTrialsPanel');
    if (trialsPnl) trialsPnl.style.display = 'none';
    const progressPnl = document.getElementById('vnProgressPanel');
    if (progressPnl) progressPnl.style.display = 'none';
    const statsPnl = document.getElementById('vnStatsPanel');
    if (statsPnl) statsPnl.style.display = 'none';
    const recapPnl = document.getElementById('vnRecapPanel');
    if (recapPnl) recapPnl.style.display = 'none';
  }

  /* ========================================
     READING STATISTICS PANEL
     ======================================== */
  function showStats() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let statsPanel = document.getElementById('vnStatsPanel');
    if (!statsPanel) {
      statsPanel = document.createElement('div');
      statsPanel.id = 'vnStatsPanel';
      panel.appendChild(statsPanel);
    }

    const s = window.state ? window.state.stats : {};
    const timeStr = window.formatPlayTime ? window.formatPlayTime(s.totalTimePlayed || 0) : '0s';
    const scenesCount = window.state && window.state.visitedScenes ? window.state.visitedScenes.length : 0;

    statsPanel.innerHTML = `
      <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">📊 Reading Statistics</h3>
      <div style="display:grid;gap:12px;max-height:350px;overflow-y:auto">
        <div class="save-slot" style="text-align:center">
          <div style="font-size:2rem">⏱️</div>
          <div class="save-slot-title">Time Played</div>
          <div style="font-size:1.5rem;color:#ffd700">${timeStr}</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="save-slot" style="text-align:center">
            <div style="font-size:1.5rem">📖</div>
            <div class="save-slot-info">Words Read</div>
            <div class="save-slot-title">${(s.wordsRead || 0).toLocaleString()}</div>
          </div>
          <div class="save-slot" style="text-align:center">
            <div style="font-size:1.5rem">💬</div>
            <div class="save-slot-info">Dialogues</div>
            <div class="save-slot-title">${s.dialoguesViewed || 0}</div>
          </div>
          <div class="save-slot" style="text-align:center">
            <div style="font-size:1.5rem">🎬</div>
            <div class="save-slot-info">Scenes</div>
            <div class="save-slot-title">${scenesCount}</div>
          </div>
          <div class="save-slot" style="text-align:center">
            <div style="font-size:1.5rem">🕉️</div>
            <div class="save-slot-info">Mantras</div>
            <div class="save-slot-title">${s.mantrasEncountered || 0}</div>
          </div>
        </div>
      </div>
      <div style="text-align:center;margin-top:15px">
        <button class="btn" onclick="goBack()">← Back</button>
      </div>
    `;
    statsPanel.style.display = 'block';
  }

  /* ========================================
     STORY RECAP PANEL
     ======================================== */
  function showRecap() {
    navigationHistory.push(currentPanel);
    hideAllPanels();
    let recapPanel = document.getElementById('vnRecapPanel');
    if (!recapPanel) {
      recapPanel = document.createElement('div');
      recapPanel.id = 'vnRecapPanel';
      panel.appendChild(recapPanel);
    }

    const recapText = window.generateRecapText ? window.generateRecapText() : "No events recorded yet.";
    const events = window.state ? window.state.storyEvents : [];

    recapPanel.innerHTML = `
      <h3 style="text-align:center;color:#ffd700;margin:0 0 15px">📖 Previously On...</h3>
      <div style="max-height:350px;overflow-y:auto">
        <div class="save-slot" style="padding:15px">
          <div style="font-style:italic;color:#aaa;margin-bottom:10px">Your journey so far:</div>
          <div style="white-space:pre-wrap;line-height:1.8;color:#ddd">${recapText}</div>
        </div>
        ${events.length === 0 ? `
          <div style="text-align:center;color:#888;margin-top:20px">
            <div style="font-size:2rem;margin-bottom:10px">🏛️</div>
            <p>Your journey through the sacred hymns has just begun...</p>
            <p style="font-size:0.9rem;color:#666">Story events will appear here as you progress.</p>
          </div>
        ` : ''}
      </div>
      <div style="text-align:center;margin-top:15px">
        <button class="btn" onclick="goBack()">← Back</button>
      </div>
    `;
    recapPanel.style.display = 'block';
  }

  // Expose navigation functions globally for inline onclick handlers
  window.showMainPanel = showMainPanel;
  window.goBack = goBack;
  window.showExtrasCategory = showExtrasCategory;
  window.showLearningCategory = showLearningCategory;

  // Debug: Log when overlay is ready
  console.log('Menu overlay initialized. Overlay element:', overlay);
  console.log('showVNOverlay function available:', typeof window.showVNOverlay);

  // Debug: Log when overlay is ready
  console.log('Menu overlay initialized. Overlay element:', overlay);
  console.log('showVNOverlay function available:', typeof window.showVNOverlay);
})();
