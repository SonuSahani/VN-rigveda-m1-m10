/*
This file: JS for the intro/trailer launcher and scene registry.
What this code does: This file stores the full list of converted intro and trailer scenes, builds the preview document for each scene, blocks unwanted navigation inside the preview, and exposes RigvedaIntroTrailerHub.mount(), createFrame(), and getSrcDoc().
When to use it: Load this when you want one central JS file to launch or mount any converted intro/trailer scene anywhere in the game.
Use with: intros_and_trailers/index.html, intro_trailer_assets.css, and the matching scene files inside intros_and_trailers/asset_modules.
*/

(function () {
'use strict';

const ASSETS = [{"id":"game-intro","source":"game_intro_test.html","title":"Game Intro","kind":"Intro","bodyMarkup":"<canvas id=\"particle-canvas\"></canvas>\r\n\r\n    <!-- Scene 1: Studio Logo -->\r\n    <div class=\"scene\" id=\"scene-studio\">\r\n        <div class=\"studio-logo\">Divine Games</div>\r\n        <div class=\"studio-tagline\">Presents</div>\r\n    </div>\r\n\r\n    <!-- Scene 2: Sanskrit Verse -->\r\n    <div class=\"scene\" id=\"scene-verse\">\r\n        <div class=\"verse-container\">\r\n            <div class=\"verse-sanskrit\">\r\n                ॐ असतो मा सद्गमय।<br>\r\n                तमसो मा ज्योतिर्गमय।\r\n            </div>\r\n            <div class=\"verse-translation\">\r\n                \"Lead me from the unreal to the real.<br>\r\n                Lead me from darkness to light.\"\r\n            </div>\r\n            <div class=\"verse-source\">— Brihadaranyaka Upanishad</div>\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Scene 3: Mandala Intro -->\r\n    <div class=\"scene\" id=\"scene-mandala\">\r\n        <div class=\"mandala-container\">\r\n            <div class=\"mandala-ring mandala-ring-1\"></div>\r\n            <div class=\"mandala-ring mandala-ring-2\"></div>\r\n            <div class=\"mandala-ring mandala-ring-3\"></div>\r\n            <div class=\"mandala-ring mandala-ring-4\"></div>\r\n            <div class=\"mandala-ring mandala-ring-5\"></div>\r\n            <div class=\"mandala-center\"></div>\r\n            <div class=\"mandala-text\">MANDALA I</div>\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Scene 4: Title -->\r\n    <div class=\"scene\" id=\"scene-title\">\r\n        <div class=\"title-om\">ॐ</div>\r\n        <div class=\"title-main\">RIGVEDA</div>\r\n        <div class=\"title-sub\">The Book of Divine Hymns</div>\r\n    </div>\r\n\r\n    <!-- Scene 5: Press Start -->\r\n    <div class=\"scene\" id=\"scene-start\">\r\n        <div class=\"start-prompt\">Press Any Key to Begin</div>\r\n    </div>\r\n\r\n    <!-- Progress Dots -->\r\n    <div class=\"progress-dots\">\r\n        <div class=\"dot\" id=\"dot-1\"></div>\r\n        <div class=\"dot\" id=\"dot-2\"></div>\r\n        <div class=\"dot\" id=\"dot-3\"></div>\r\n        <div class=\"dot\" id=\"dot-4\"></div>\r\n        <div class=\"dot\" id=\"dot-5\"></div>\r\n    </div>\r\n\r\n    <!-- Skip Button -->\r\n    <button class=\"skip-btn\" onclick=\"skipIntro()\">SKIP →</button>","headLinks":[],"externalScripts":["<script src=\"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js\"><\\/script>"],"cssFile":"asset_modules/game-intro.asset.css","jsFile":"asset_modules/game-intro.asset.js"},{"id":"cinematic-trailer","source":"cinematic_trailer_test.html","title":"Cinematic Trailer","kind":"Trailer","bodyMarkup":"<!-- Custom Cursor -->\r\n    <div class=\"custom-cursor\" id=\"cursor\"></div>\r\n\r\n    <!-- Fade Overlay -->\r\n    <div class=\"fade-overlay\" id=\"fadeOverlay\"></div>\r\n\r\n    <!-- Flash Overlay -->\r\n    <div class=\"flash-overlay\" id=\"flashOverlay\"></div>\r\n\r\n    <!-- Letterbox Bars -->\r\n    <div class=\"letterbox letterbox-top\" id=\"letterboxTop\"></div>\r\n    <div class=\"letterbox letterbox-bottom\" id=\"letterboxBottom\"></div>\r\n\r\n    <!-- 3D Canvas Container -->\r\n    <div id=\"canvas-container\"></div>\r\n\r\n    <!-- Mandala Background -->\r\n    <div class=\"mandala-bg\" id=\"mandalaBg\"></div>\r\n\r\n    <!-- Divine Light Rays -->\r\n    <div class=\"divine-rays\" id=\"divineRays\"></div>\r\n\r\n    <!-- Particle Canvas -->\r\n    <canvas id=\"particle-canvas\"></canvas>\r\n\r\n    <!-- Vignette -->\r\n    <div class=\"vignette\"></div>\r\n\r\n    <!-- Film Grain -->\r\n    <div class=\"film-grain\"></div>\r\n\r\n    <!-- Title Container -->\r\n    <div class=\"title-container\" id=\"titleContainer\">\r\n        <div class=\"sanskrit-title\" id=\"sanskritTitle\">ऋग्वेद</div>\r\n        <div class=\"english-title\" id=\"englishTitle\">RIGVEDA</div>\r\n        <div class=\"subtitle\" id=\"subtitle\">The Book of Hymns</div>\r\n    </div>\r\n\r\n    <!-- Scene Title -->\r\n    <div class=\"scene-title\" id=\"sceneTitle\">\r\n        <h2 id=\"sceneTitleText\">MANDALA I</h2>\r\n        <p id=\"sceneSubtitleText\">Hymns to Agni</p>\r\n    </div>\r\n\r\n    <!-- Character Container -->\r\n    <div class=\"character-container\">\r\n        <img class=\"character-sprite apsara\" id=\"apsaraSprite\" src=\"../sprite/apa/apsara_guiding_glow.png\" alt=\"Apsara\">\r\n        <img class=\"character-sprite gandharva\" id=\"gandharvaSprite\" src=\"../sprite/gan/gandharva_Explaining Pose.png\"\r\n            alt=\"Gandharva\">\r\n    </div>\r\n\r\n    <!-- Narration Container -->\r\n    <div class=\"narration-container\" id=\"narrationContainer\">\r\n        <div class=\"narration-sanskrit\" id=\"narrationSanskrit\"></div>\r\n        <div class=\"narration-text\" id=\"narrationText\"></div>\r\n    </div>\r\n\r\n    <!-- Deity Reveal -->\r\n    <div class=\"deity-reveal\" id=\"deityReveal\">\r\n        <div class=\"deity-silhouette\"></div>\r\n        <div class=\"deity-name\" id=\"deityName\">AGNI</div>\r\n    </div>\r\n\r\n    <!-- Progress Bar -->\r\n    <div class=\"progress-container\">\r\n        <div class=\"progress-bar\" id=\"progressBar\"></div>\r\n    </div>\r\n\r\n    <!-- Controls -->\r\n    <div class=\"controls\">\r\n        <button class=\"control-btn\" id=\"playBtn\" onclick=\"playTrailer()\">▶ PLAY</button>\r\n        <button class=\"control-btn\" id=\"skipBtn\" onclick=\"skipToEnd()\">⏭ SKIP</button>\r\n        <button class=\"control-btn\" id=\"replayBtn\" onclick=\"replayTrailer()\" style=\"display: none;\">↺ REPLAY</button>\r\n    </div>\r\n\r\n    <!-- Libraries -->","headLinks":[],"externalScripts":["<script src=\"https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js\"><\\/script>","<script src=\"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js\"><\\/script>"],"cssFile":"asset_modules/cinematic-trailer.asset.css","jsFile":"asset_modules/cinematic-trailer.asset.js"},{"id":"trailer-3d","source":"trailer_3d_test.html","title":"3D Trailer","kind":"Trailer","bodyMarkup":"<div id=\"canvas-container\"></div>\r\n    <div class=\"vignette\"></div>\r\n\r\n    <div class=\"fade-overlay\" id=\"fadeOverlay\"></div>\r\n    <div class=\"flash-overlay\" id=\"flashOverlay\"></div>\r\n\r\n    <div class=\"text-container\" id=\"textContainer\">\r\n        <div class=\"studio-text text-hidden\" id=\"studioText\">Divine Games Presents</div>\r\n        <div class=\"verse-sanskrit text-hidden\" id=\"verseSanskrit\"></div>\r\n        <div class=\"verse-english text-hidden\" id=\"verseEnglish\"></div>\r\n        <div class=\"title-om text-hidden\" id=\"titleOm\">ॐ</div>\r\n        <div class=\"title-sanskrit text-hidden\" id=\"titleSanskrit\">ऋग्वेद</div>\r\n        <div class=\"title-english text-hidden\" id=\"titleEnglish\">RIGVEDA</div>\r\n        <div class=\"title-tagline text-hidden\" id=\"titleTagline\">The Book of Divine Hymns</div>\r\n        <div class=\"final-cta text-hidden\" id=\"finalCta\">Experience the Divine</div>\r\n    </div>\r\n\r\n    <div class=\"progress-bar\" id=\"progressBar\"></div>\r\n    <div class=\"controls\">\r\n        <button class=\"btn\" id=\"playBtn\" onclick=\"togglePlay()\">▶ PLAY</button>\r\n        <button class=\"btn\" onclick=\"skipTrailer()\">⏭ SKIP</button>\r\n    </div>","headLinks":[],"externalScripts":["<script src=\"https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js\"><\\/script>","<script src=\"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js\"><\\/script>"],"cssFile":"asset_modules/trailer-3d.asset.css","jsFile":"asset_modules/trailer-3d.asset.js"},{"id":"trailer-animejs","source":"trailer_animejs_test.html","title":"Anime.js Trailer","kind":"Trailer","bodyMarkup":"<canvas id=\"particles\"></canvas>\r\n    <div class=\"vignette\"></div>\r\n\r\n    <div class=\"letterbox letterbox-top\" id=\"lbTop\"></div>\r\n    <div class=\"letterbox letterbox-bottom\" id=\"lbBottom\"></div>\r\n\r\n    <div class=\"fade-overlay\" id=\"fadeOverlay\"></div>\r\n    <div class=\"flash-overlay\" id=\"flashOverlay\"></div>\r\n\r\n    <!-- Scene 1: Studio -->\r\n    <div class=\"scene\" id=\"scene1\">\r\n        <div class=\"studio-text\" id=\"studioText\">Divine Games Presents</div>\r\n    </div>\r\n\r\n    <!-- Scene 2: Sanskrit Quote -->\r\n    <div class=\"scene\" id=\"scene2\">\r\n        <div class=\"sanskrit-verse\" id=\"sanskritVerse\">अग्निमीळे पुरोहितं<br>यज्ञस्य देवमृत्विजम्</div>\r\n        <div class=\"verse-translation\" id=\"verseTranslation\">\"I praise Agni, the chosen priest...\"</div>\r\n    </div>\r\n\r\n    <!-- Scene 3: Title -->\r\n    <div class=\"scene\" id=\"scene3\">\r\n        <div class=\"main-title\">\r\n            <div class=\"title-om\" id=\"titleOm\">ॐ</div>\r\n            <div class=\"title-sanskrit\" id=\"titleSanskrit\">ऋग्वेद</div>\r\n            <div class=\"title-english\" id=\"titleEnglish\">RIGVEDA</div>\r\n            <div class=\"title-tagline\" id=\"titleTagline\">The Book of Divine Hymns</div>\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Scene 4: Deities -->\r\n    <div class=\"scene\" id=\"scene4\">\r\n        <div class=\"deities-grid\">\r\n            <div class=\"deity-card\" id=\"deity1\">\r\n                <div class=\"deity-symbol\">🔥</div>\r\n                <div class=\"deity-name\">AGNI</div>\r\n            </div>\r\n            <div class=\"deity-card\" id=\"deity2\">\r\n                <div class=\"deity-symbol\">⚡</div>\r\n                <div class=\"deity-name\">INDRA</div>\r\n            </div>\r\n            <div class=\"deity-card\" id=\"deity3\">\r\n                <div class=\"deity-symbol\">🌊</div>\r\n                <div class=\"deity-name\">VARUNA</div>\r\n            </div>\r\n            <div class=\"deity-card\" id=\"deity4\">\r\n                <div class=\"deity-symbol\">☀️</div>\r\n                <div class=\"deity-name\">SURYA</div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Scene 5: Features -->\r\n    <div class=\"scene\" id=\"scene5\">\r\n        <div class=\"feature-list\">\r\n            <div class=\"feature-item\" id=\"feat1\">✦ 1,028 Sacred Hymns</div>\r\n            <div class=\"feature-item\" id=\"feat2\">✦ 10 Divine Mandalas</div>\r\n            <div class=\"feature-item\" id=\"feat3\">✦ Ancient Wisdom Revealed</div>\r\n            <div class=\"feature-item\" id=\"feat4\">✦ Your Journey Awaits</div>\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Scene 6: Final -->\r\n    <div class=\"scene\" id=\"scene6\">\r\n        <div class=\"main-title\">\r\n            <div class=\"title-sanskrit\" id=\"finalSanskrit\">ऋग्वेद</div>\r\n            <div class=\"title-english\" id=\"finalEnglish\">RIGVEDA</div>\r\n            <div class=\"final-cta\" id=\"finalCta\">Coming Soon</div>\r\n        </div>\r\n    </div>\r\n\r\n    <div class=\"progress-bar\" id=\"progressBar\"></div>\r\n\r\n    <div class=\"controls\">\r\n        <button class=\"ctrl-btn\" id=\"playBtn\" onclick=\"togglePlay()\">▶ PLAY</button>\r\n        <button class=\"ctrl-btn\" onclick=\"skipTrailer()\">⏭ SKIP</button>\r\n    </div>\r\n\r\n    <!-- Anime.js -->","headLinks":[],"externalScripts":["<script src=\"https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js\"><\\/script>"],"cssFile":"asset_modules/trailer-animejs.asset.css","jsFile":"asset_modules/trailer-animejs.asset.js"},{"id":"rigveda-trailers","source":"rigveda_trailers.html","title":"Unified Trailer Launcher","kind":"Launcher","bodyMarkup":"<!-- Test Page Menu -->\r\n    <div class=\"test-page\" id=\"testPage\">\r\n        <h1>🕉️ Rigveda Trailers</h1>\r\n        <p>\r\n            This unified test page contains all trailer modes for the Rigveda game.\r\n            Select a trailer to preview. After approval, these can be integrated into the main game.\r\n        </p>\r\n\r\n        <div class=\"trailer-buttons\">\r\n            <button class=\"trailer-btn\" onclick=\"playTrailer('intro')\">\r\n                <span class=\"btn-title\">🎬 Game Intro</span>\r\n                <span class=\"btn-desc\">Studio logo, Sanskrit verse, Mandala</span>\r\n            </button>\r\n\r\n            <button class=\"trailer-btn\" onclick=\"playTrailer('cinematic')\">\r\n                <span class=\"btn-title\">🎥 Cinematic Trailer</span>\r\n                <span class=\"btn-desc\">Full trailer with characters & deities</span>\r\n            </button>\r\n        </div>\r\n\r\n        <div class=\"status\" id=\"status\">\r\n            Select a trailer to begin\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Trailer Container -->\r\n    <div id=\"trailerContainer\" class=\"trailer-container hidden\"></div>\r\n\r\n    <!-- Back Button (shown during trailer) -->\r\n    <button class=\"back-btn hidden\" id=\"backBtn\" onclick=\"stopTrailer()\">← Back to Menu</button>\r\n\r\n    <!-- Dependencies -->\r\n    \r\n\r\n    <!-- Unified Trailer System -->","headLinks":["<link rel=\"stylesheet\" href=\"rigveda_trailers.css\">"],"externalScripts":["<script src=\"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js\"><\\/script>","<script src=\"rigveda_trailers.js\"><\\/script>"],"cssFile":"asset_modules/rigveda-trailers.asset.css","jsFile":"asset_modules/rigveda-trailers.asset.js"}];

function findAsset(id) {
    return ASSETS.find(function (asset) { return asset.id === id; }) || null;
}

function getSearchText(asset) {
    return [asset.title, asset.kind, asset.id].join(' ').toLowerCase();
}

function getSafeBodyMarkup(asset) {
    return asset.bodyMarkup.replace(/history\.back\(\)/g, 'window.__mediaShellClose()');
}

function getShellBootstrap() {
    return [
        '<script>',
        '(function(){',
        'window.__mediaShellClose=function(){return false;};',
        'try{window.history.back=window.__mediaShellClose;}catch(error){}',
        'window.addEventListener("click",function(event){',
        'var anchor=event.target.closest&&event.target.closest("a[href]");',
        'if(!anchor){return;}',
        'var href=anchor.getAttribute("href")||"";',
        'if(!href||href.charAt(0)==="#"||href.indexOf("javascript:")===0){return;}',
        'event.preventDefault();',
        '},true);',
        '})();',
        '<\/script>'
    ].join('');
}

function buildSrcDoc(asset) {
    const baseHref = new URL('./', window.location.href).href;
    const headBits = [];
    headBits.push('<meta charset="UTF-8">');
    headBits.push('<meta name="viewport" content="width=device-width, initial-scale=1.0">');
    headBits.push('<base href="' + baseHref + '">');
    headBits.push('<title>' + asset.title + '</title>');
    asset.headLinks.forEach(function (tag) { headBits.push(tag); });
    headBits.push('<link rel="stylesheet" href="' + asset.cssFile + '">');
    const bodyBits = [];
    bodyBits.push(getShellBootstrap());
    bodyBits.push(getSafeBodyMarkup(asset));
    asset.externalScripts.forEach(function (tag) { bodyBits.push(tag); });
    bodyBits.push('<script src="' + asset.jsFile + '"><\/script>');
    return '<!DOCTYPE html><html lang="en"><head>' + headBits.join('') + '</head><body>' + bodyBits.join('') + '</body></html>';
}

function createFrame(asset, options) {
    const frame = document.createElement('iframe');
    frame.className = (options && options.className) || 'intro-trailer-frame';
    frame.setAttribute('title', asset.title);
    frame.setAttribute('loading', 'lazy');
    frame.srcdoc = buildSrcDoc(asset);
    return frame;
}

function mountAsset(id, target, options) {
    const asset = findAsset(id);
    if (!asset) {
        throw new Error('Unknown asset: ' + id);
    }
    const node = typeof target === 'string' ? document.querySelector(target) : target;
    if (!node) {
        throw new Error('Mount target not found for asset: ' + id);
    }
    if (node.tagName === 'IFRAME') {
        node.srcdoc = buildSrcDoc(asset);
        node.setAttribute('title', asset.title);
        return node;
    }
    node.innerHTML = '';
    const frame = createFrame(asset, options || {});
    node.appendChild(frame);
    return frame;
}

window.RigvedaIntroTrailerHub = {
    ids: ASSETS.map(function (asset) { return asset.id; }),
    list: function () {
        return ASSETS.map(function (asset) {
            return { id: asset.id, title: asset.title, kind: asset.kind, cssFile: asset.cssFile, jsFile: asset.jsFile };
        });
    },
    get: function (id) {
        const asset = findAsset(id);
        if (!asset) {
            return null;
        }
        return {
            id: asset.id,
            title: asset.title,
            kind: asset.kind,
            cssFile: asset.cssFile,
            jsFile: asset.jsFile,
            headLinks: asset.headLinks.slice(),
            externalScripts: asset.externalScripts.slice(),
            bodyMarkup: getSafeBodyMarkup(asset)
        };
    },
    getSrcDoc: function (id) {
        const asset = findAsset(id);
        return asset ? buildSrcDoc(asset) : null;
    },
    createFrame: function (id, options) {
        const asset = findAsset(id);
        if (!asset) {
            throw new Error('Unknown asset: ' + id);
        }
        return createFrame(asset, options || {});
    },
    mount: mountAsset
};

const mediaList = document.getElementById('mediaList');
const mediaSearch = document.getElementById('mediaSearch');
const mediaPreview = document.getElementById('mediaPreview');
const mediaTitle = document.getElementById('mediaTitle');
const mediaMeta = document.getElementById('mediaMeta');
const reloadMediaBtn = document.getElementById('reloadMediaBtn');
let selectedAssetId = ASSETS.length ? ASSETS[0].id : null;

function renderMeta(asset) {
    if (!mediaMeta) {
        return;
    }
    mediaMeta.innerHTML = [
        '<span class="media-pill">Type: ' + asset.kind + '</span>',
        '<span class="media-pill">CSS: ' + asset.cssFile + '</span>',
        '<span class="media-pill">JS: ' + asset.jsFile + '</span>',
        '<span class="media-pill">Mount: RigvedaIntroTrailerHub.mount(' + JSON.stringify(asset.id) + ', target)</span>',
        '<span class="media-pill">Total Scenes: ' + ASSETS.length + '</span>'
    ].join('');
}

function syncButtons() {
    if (!mediaList) {
        return;
    }
    mediaList.querySelectorAll('[data-media-id]').forEach(function (button) {
        button.classList.toggle('is-active', button.getAttribute('data-media-id') === selectedAssetId);
    });
}

function loadSelectedAsset() {
    const asset = findAsset(selectedAssetId);
    if (!asset || !mediaPreview) {
        return;
    }
    mediaPreview.srcdoc = buildSrcDoc(asset);
    if (mediaTitle) {
        mediaTitle.textContent = asset.title;
    }
    renderMeta(asset);
    syncButtons();
}

function renderList(filterText) {
    if (!mediaList) {
        return;
    }
    const q = String(filterText || '').trim().toLowerCase();
    const filtered = ASSETS.filter(function (asset) {
        if (!q) {
            return true;
        }
        return getSearchText(asset).indexOf(q) !== -1;
    });
    mediaList.innerHTML = filtered.map(function (asset) {
        return [
            '<button type="button" class="media-card' + (asset.id === selectedAssetId ? ' is-active' : '') + '" data-media-id="' + asset.id + '">',
            '<span class="media-card-title">' + asset.title + '</span>',
            '<span class="media-card-meta">' + asset.kind + ' module</span>',
            '</button>'
        ].join('');
    }).join('');
}

if (mediaList) {
    renderList('');
    mediaList.addEventListener('click', function (event) {
        const button = event.target.closest('[data-media-id]');
        if (!button) {
            return;
        }
        selectedAssetId = button.getAttribute('data-media-id');
        loadSelectedAsset();
    });
}
if (mediaSearch) {
    mediaSearch.addEventListener('input', function () {
        renderList(mediaSearch.value);
    });
}
if (reloadMediaBtn) {
    reloadMediaBtn.addEventListener('click', function () {
        loadSelectedAsset();
    });
}
if (selectedAssetId) {
    loadSelectedAsset();
}
})();
