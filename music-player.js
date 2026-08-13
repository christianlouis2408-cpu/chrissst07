// ================================================
//  FLOATING MUSIC PANEL — CHRISTIAN LOUIS PORTFOLIO
//  Spotify iFrame Embed — Chill Vibes Playlist
// ================================================
(function () {

    var PLAYLIST_FILES = [
        { title: "Backstreet Boys - Shape Of My Heart", src: encodeURI("Backstreet_Boys_-_Shape_Of_My_Heart_Official_HD_Video_ (1).mp3") },
        { title: "Bruno Mars - Cha Cha Cha", src: encodeURI("Bruno_Mars_-_Cha_Cha_Cha_Lyrics_ (1).mp3") },
        { title: "Bruno Mars - Risk It All", src: encodeURI("Bruno_Mars_-_Risk_It_All (1).mp3") },
        { title: "Daniel Caesar & H.E.R. - Best Part", src: encodeURI("Daniel_Caesar_H.E.R._-_Best_Part_a_Visual.mp3") },
        { title: "Hindia ft. Rara Sekar - Membasuh", src: encodeURI("Hindia_ft._Rara_Sekar_-_Membasuh_Official_Lyric_Commentary_Video_1_ (1).mp3") },
        { title: "The 1975 - About You", src: encodeURI("The_1975_-_About_You_Official_ (1).mp3") },
        { title: "TEH HIJAU - TULUS", src: encodeURI("TEH_HIJAU_-_TULUS.mp3") }
    ];
    var currentTrackIndex = 0;
    var STORAGE_KEY  = 'music-panel-open';

    // ── Buat HTML panel ────────────────────────────────────
    function createPanel() {
        var panel = document.createElement('div');
        panel.id  = 'floating-music-panel';
        panel.innerHTML = [
            '<div class="fmp-handle" id="fmp-handle" title="Geser panel">',
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">',
                    '<circle cx="9"  cy="5"  r="1" fill="currentColor"/>',
                    '<circle cx="9"  cy="12" r="1" fill="currentColor"/>',
                    '<circle cx="9"  cy="19" r="1" fill="currentColor"/>',
                    '<circle cx="15" cy="5"  r="1" fill="currentColor"/>',
                    '<circle cx="15" cy="12" r="1" fill="currentColor"/>',
                    '<circle cx="15" cy="19" r="1" fill="currentColor"/>',
                '</svg>',
            '</div>',
            '<div class="fmp-header">',
                '<div class="fmp-header-left">',
                    '<span class="fmp-note-icon">&#9836;</span>',
                    '<div>',
                        '<p class="fmp-label">Playlist Pilihan</p>',
                        '<p class="fmp-title">CHILL Vibes</p>',
                    '</div>',
                '</div>',
                '<button class="fmp-close-btn" id="fmp-close-btn" title="Tutup" aria-label="Tutup panel musik">',
                    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">',
                        '<path d="M18 6L6 18M6 6l12 12"/>',
                    '</svg>',
                '</button>',
            '</div>',
            '<div class="fmp-body" style="padding: 10px; background: rgba(0, 0, 0, 0.4); display: flex; flex-direction: column; gap: 8px;">',
                '<div id="fmp-current-track" style="font-size: 13px; font-weight: 500; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #fff;">Memuat...</div>',
                '<audio id="fmp-audio-player" controls style="width: 100%; height: 35px; border-radius: 4px;"></audio>',
                '<div style="display: flex; justify-content: center; align-items: center; gap: 10px; margin-top: 5px;">',
                    '<button id="fmp-vol-down-btn" title="Kecilkan Volume" style="background: rgba(255,255,255,0.1); border: none; border-radius: 50%; color: white; cursor: pointer; width: 25px; height: 25px; display: flex; align-items: center; justify-content: center; transition: background 0.2s; font-size: 16px;">-</button>',
                    '<button id="fmp-prev-btn" style="background: rgba(255,255,255,0.1); border: none; border-radius: 50%; color: white; cursor: pointer; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; transition: background 0.2s;">&#9194;</button>',
                    '<button id="fmp-next-btn" style="background: rgba(255,255,255,0.1); border: none; border-radius: 50%; color: white; cursor: pointer; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; transition: background 0.2s;">&#9193;</button>',
                    '<button id="fmp-vol-up-btn" title="Besarkan Volume" style="background: rgba(255,255,255,0.1); border: none; border-radius: 50%; color: white; cursor: pointer; width: 25px; height: 25px; display: flex; align-items: center; justify-content: center; transition: background 0.2s; font-size: 16px;">+</button>',
                '</div>',
            '</div>',
            '<div class="fmp-footer"><span class="fmp-footer-text">&#9670; Nikmati musiknya &#9670;</span></div>'
        ].join('');
        document.body.appendChild(panel);
        return panel;
    }

    // ── Buat tombol toggle ─────────────────────────────────
    function createToggleBtn() {
        var btn = document.createElement('button');
        btn.id  = 'fmp-toggle-btn';
        btn.title = 'Buka / Tutup Chill Vibes';
        btn.setAttribute('aria-label', 'Buka / Tutup Playlist');
        btn.innerHTML = [
            '<span class="fmp-btn-icon">',
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">',
                    '<path d="M9 18V5l12-2v13"/>',
                    '<circle cx="6"  cy="18" r="3"/>',
                    '<circle cx="18" cy="16" r="3"/>',
                '</svg>',
            '</span>',
            '<span class="fmp-btn-label">Chill Vibes</span>',
            '<span class="fmp-btn-ping"></span>'
        ].join('');
        document.body.appendChild(btn);
        return btn;
    }

    // ── Inisialisasi Local Audio Player ────────────────────
    function initLocalPlayer() {
        var audio = document.getElementById('fmp-audio-player');
        var trackDisplay = document.getElementById('fmp-current-track');
        var prevBtn = document.getElementById('fmp-prev-btn');
        var nextBtn = document.getElementById('fmp-next-btn');
        var volDownBtn = document.getElementById('fmp-vol-down-btn');
        var volUpBtn = document.getElementById('fmp-vol-up-btn');
        
        if (!audio) return;

        function loadTrack(index, autoPlay) {
            if (index < 0) index = PLAYLIST_FILES.length - 1;
            if (index >= PLAYLIST_FILES.length) index = 0;
            currentTrackIndex = index;
            var track = PLAYLIST_FILES[currentTrackIndex];
            audio.src = track.src;
            trackDisplay.textContent = track.title;
            trackDisplay.title = track.title;
            if (autoPlay) {
                audio.play().catch(function(e) {
                    console.log("Autoplay prevented:", e);
                });
            }
        }

        audio.addEventListener('ended', function() {
            loadTrack(currentTrackIndex + 1, true);
        });

        prevBtn.addEventListener('click', function() {
            loadTrack(currentTrackIndex - 1, true);
        });

        nextBtn.addEventListener('click', function() {
            loadTrack(currentTrackIndex + 1, true);
        });

        if (volDownBtn) {
            volDownBtn.addEventListener('click', function() {
                audio.volume = Math.max(0, audio.volume - 0.1);
            });
        }

        if (volUpBtn) {
            volUpBtn.addEventListener('click', function() {
                audio.volume = Math.min(1, audio.volume + 0.1);
            });
        }

        // Load first track on init
        loadTrack(0, false);
    }

    // ── Drag support ───────────────────────────────────────
    function makeDraggable(panel, handle) {
        var drag = false, sx, sy, sl, st;
        handle.addEventListener('mousedown', function (e) {
            drag = true; sx = e.clientX; sy = e.clientY;
            var r = panel.getBoundingClientRect(); sl = r.left; st = r.top;
            panel.style.transition = 'none';
            document.body.style.userSelect = 'none';
            e.preventDefault();
        });
        document.addEventListener('mousemove', function (e) {
            if (!drag) return;
            panel.style.left   = Math.max(0, Math.min(sl + e.clientX - sx, window.innerWidth  - panel.offsetWidth))  + 'px';
            panel.style.top    = Math.max(0, Math.min(st + e.clientY - sy, window.innerHeight - panel.offsetHeight)) + 'px';
            panel.style.right  = 'auto'; panel.style.bottom = 'auto';
        });
        document.addEventListener('mouseup', function () {
            if (drag) { drag = false; panel.style.transition = ''; document.body.style.userSelect = ''; }
        });
        handle.addEventListener('touchstart', function (e) {
            var t = e.touches[0]; drag = true; sx = t.clientX; sy = t.clientY;
            var r = panel.getBoundingClientRect(); sl = r.left; st = r.top;
            panel.style.transition = 'none';
        }, { passive: true });
        document.addEventListener('touchmove', function (e) {
            if (!drag) return; var t = e.touches[0];
            panel.style.left   = Math.max(0, Math.min(sl + t.clientX - sx, window.innerWidth  - panel.offsetWidth))  + 'px';
            panel.style.top    = Math.max(0, Math.min(st + t.clientY - sy, window.innerHeight - panel.offsetHeight)) + 'px';
            panel.style.right  = 'auto'; panel.style.bottom = 'auto';
        }, { passive: true });
        document.addEventListener('touchend', function () {
            if (drag) { drag = false; panel.style.transition = ''; }
        });
    }

    // ── Buka / Tutup ───────────────────────────────────────
    function openPanel(panel, btn) {
        panel.classList.add('fmp-visible'); btn.classList.add('fmp-active');
        localStorage.setItem(STORAGE_KEY, '1');
    }
    function closePanel(panel, btn) {
        panel.classList.remove('fmp-visible'); btn.classList.remove('fmp-active');
        localStorage.setItem(STORAGE_KEY, '0');
    }

    // ── Init utama ─────────────────────────────────────────
    function init() {
        var panel     = createPanel();
        var toggleBtn = createToggleBtn();
        var handle    = panel.querySelector('#fmp-handle');
        var closeBtn  = panel.querySelector('#fmp-close-btn');

        makeDraggable(panel, handle);
        initLocalPlayer();

        if (localStorage.getItem(STORAGE_KEY) !== '0') {
            setTimeout(function () { openPanel(panel, toggleBtn); }, 800);
        }
        toggleBtn.addEventListener('click', function () {
            panel.classList.contains('fmp-visible') ? closePanel(panel, toggleBtn) : openPanel(panel, toggleBtn);
        });
        closeBtn.addEventListener('click', function () { closePanel(panel, toggleBtn); });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
