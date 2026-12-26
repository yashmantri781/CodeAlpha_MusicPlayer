/* ==========================================================================
   SONORA — Premium Music Player Logic (HTML5 Audio API + Vanilla JS)
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. CATALOG & PLAYLIST DATA (Royalty-free local WAV + PNG assets)
  // --------------------------------------------------------------------------
  const TRACKS = [
    {
      id: 'track-01',
      title: 'Midnight Horizon',
      artist: 'Aetheris',
      genre: 'Synthwave',
      duration: 32,
      src: 'assets/audio/midnight-horizon.wav',
      art: 'assets/images/midnight-horizon.png',
    },
    {
      id: 'track-02',
      title: 'Velvet Rain',
      artist: 'LoFi Atelier',
      genre: 'Lo-Fi',
      duration: 28,
      src: 'assets/audio/velvet-rain.wav',
      art: 'assets/images/velvet-rain.png',
    },
    {
      id: 'track-03',
      title: 'Solar Drift',
      artist: 'Kaelen Vance',
      genre: 'Electronic',
      duration: 34,
      src: 'assets/audio/solar-drift.wav',
      art: 'assets/images/solar-drift.png',
    },
    {
      id: 'track-04',
      title: 'Obsidian Echo',
      artist: 'Nyx & The Void',
      genre: 'Ambient',
      duration: 30,
      src: 'assets/audio/obsidian-echo.wav',
      art: 'assets/images/obsidian-echo.png',
    },
    {
      id: 'track-05',
      title: 'Golden Hour Drive',
      artist: 'Solstice',
      genre: 'Synthwave',
      duration: 36,
      src: 'assets/audio/golden-hour-drive.wav',
      art: 'assets/images/golden-hour-drive.png',
    },
    {
      id: 'track-06',
      title: 'Neon Cascades',
      artist: 'Kuroda',
      genre: 'Electronic',
      duration: 29,
      src: 'assets/audio/neon-cascades.wav',
      art: 'assets/images/neon-cascades.png',
    },
    {
      id: 'track-07',
      title: 'Paper Lanterns',
      artist: 'Minaori',
      genre: 'Ambient',
      duration: 31,
      src: 'assets/audio/paper-lanterns.wav',
      art: 'assets/images/paper-lanterns.png',
    },
    {
      id: 'track-08',
      title: 'Lunar Tide',
      artist: 'Aetheris',
      genre: 'Ambient',
      duration: 35,
      src: 'assets/audio/lunar-tide.wav',
      art: 'assets/images/lunar-tide.png',
    },
    {
      id: 'track-09',
      title: 'Glass Botanical',
      artist: 'Elowen',
      genre: 'Lo-Fi',
      duration: 27,
      src: 'assets/audio/glass-botanical.wav',
      art: 'assets/images/glass-botanical.png',
    },
    {
      id: 'track-10',
      title: 'Static Bloom',
      artist: 'LoFi Atelier',
      genre: 'Lo-Fi',
      duration: 33,
      src: 'assets/audio/static-bloom.wav',
      art: 'assets/images/static-bloom.png',
    },
    {
      id: 'track-11',
      title: 'Aurora Pulse',
      artist: 'Solstice',
      genre: 'Electronic',
      duration: 30,
      src: 'assets/audio/aurora-pulse.wav',
      art: 'assets/images/aurora-pulse.png',
    },
    {
      id: 'track-12',
      title: 'Velvet Afterglow',
      artist: 'Kaelen Vance',
      genre: 'Synthwave',
      duration: 32,
      src: 'assets/audio/velvet-afterglow.wav',
      art: 'assets/images/velvet-afterglow.png',
    },
  ];

  const PLAYLISTS = [
    {
      id: 'pl-midnight',
      name: 'Late Night Drive',
      description: 'Sleek synthwave and nocturnal electronic grooves built for open highways.',
      color: '#8b5cf6',
      cover: 'assets/images/golden-hour-drive.png',
      trackIds: ['track-01', 'track-05', 'track-06', 'track-11', 'track-12'],
    },
    {
      id: 'pl-lofi',
      name: 'Chill Lo-Fi',
      description: 'Warm tape textures, mellow keys, and gentle downtempo beats.',
      color: '#06b6d4',
      cover: 'assets/images/velvet-rain.png',
      trackIds: ['track-02', 'track-07', 'track-09', 'track-10'],
    },
    {
      id: 'pl-ambient',
      name: 'Ambient Horizons',
      description: 'Expansive soundscapes and weightless harmonic pads for deep calm.',
      color: '#10b981',
      cover: 'assets/images/lunar-tide.png',
      trackIds: ['track-04', 'track-07', 'track-08', 'track-09'],
    },
    {
      id: 'pl-focus',
      name: 'Deep Focus',
      description: 'Steady rhythmic instrumentals engineered to keep you in flow.',
      color: '#f59e0b',
      cover: 'assets/images/solar-drift.png',
      trackIds: ['track-01', 'track-03', 'track-06', 'track-10', 'track-11'],
    },
  ];

  // --------------------------------------------------------------------------
  // 2. APPLICATION STATE & STORAGE KEYS
  // --------------------------------------------------------------------------
  const STORAGE_KEYS = {
    FAVORITES: 'sonora_favorites_v1',
    RECENT: 'sonora_recent_v1',
    VOLUME: 'sonora_volume_v1',
  };

  const state = {
    currentTrackId: TRACKS[0].id,
    queue: TRACKS.map((t) => t.id),
    isPlaying: false,
    isShuffle: false,
    repeatMode: 'off', // 'off' | 'all' | 'one'
    volume: loadStoredVolume(),
    isMuted: false,
    favorites: loadStoredArray(STORAGE_KEYS.FAVORITES),
    recent: loadStoredArray(STORAGE_KEYS.RECENT),
    activeView: 'home',
    activePlaylistId: null,
    discoverGenre: 'All',
    searchQuery: '',
    isDraggingSeek: false,
  };

  // HTML5 Audio instance
  const audio = new Audio();
  audio.preload = 'metadata';
  audio.volume = state.volume;

  // --------------------------------------------------------------------------
  // 3. DOM REFERENCES
  // --------------------------------------------------------------------------
  const el = {
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    openSidebarBtn: document.getElementById('openSidebarBtn'),
    closeSidebarBtn: document.getElementById('closeSidebarBtn'),
    sidebarPlaylists: document.getElementById('sidebarPlaylists'),
    navItems: document.querySelectorAll('.nav-item[data-view]'),
    favoritesCountBadge: document.getElementById('favoritesCountBadge'),

    welcomeHeading: document.getElementById('welcomeHeading'),
    featuredTotalDuration: document.getElementById('featuredTotalDuration'),
    playFeaturedBtn: document.getElementById('playFeaturedBtn'),
    shuffleFeaturedBtn: document.getElementById('shuffleFeaturedBtn'),

    recentlyPlayedGrid: document.getElementById('recentlyPlayedGrid'),
    clearRecentBtn: document.getElementById('clearRecentBtn'),
    trendingTracksList: document.getElementById('trendingTracksList'),
    playlistCardsGrid: document.getElementById('playlistCardsGrid'),

    genreFilters: document.getElementById('genreFilters'),
    discoverGrid: document.getElementById('discoverGrid'),
    libraryTracksList: document.getElementById('libraryTracksList'),
    playLibraryBtn: document.getElementById('playLibraryBtn'),

    favoritesList: document.getElementById('favoritesList'),
    playFavoritesBtn: document.getElementById('playFavoritesBtn'),

    playlistDetailCover: document.getElementById('playlistDetailCover'),
    playlistDetailTitle: document.getElementById('playlistDetailTitle'),
    playlistDetailDesc: document.getElementById('playlistDetailDesc'),
    playPlaylistBtn: document.getElementById('playPlaylistBtn'),
    playlistDetailTracks: document.getElementById('playlistDetailTracks'),

    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    searchResultsContainer: document.getElementById('searchResultsContainer'),

    // Player Bar
    playerArt: document.getElementById('playerArt'),
    playerTitle: document.getElementById('playerTitle'),
    playerArtist: document.getElementById('playerArtist'),
    playerFavBtn: document.getElementById('playerFavBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    prevBtn: document.getElementById('prevBtn'),
    playPauseBtn: document.getElementById('playPauseBtn'),
    playIcon: document.getElementById('playIcon'),
    pauseIcon: document.getElementById('pauseIcon'),
    nextBtn: document.getElementById('nextBtn'),
    repeatBtn: document.getElementById('repeatBtn'),
    repeatOneBadge: document.getElementById('repeatOneBadge'),
    currentTime: document.getElementById('currentTime'),
    totalDuration: document.getElementById('totalDuration'),
    progressBar: document.getElementById('progressBar'),
    progressFill: document.getElementById('progressFill'),
    progressThumb: document.getElementById('progressThumb'),
    muteBtn: document.getElementById('muteBtn'),
    volHighIcon: document.getElementById('volHighIcon'),
    volMuteIcon: document.getElementById('volMuteIcon'),
    volumeSlider: document.getElementById('volumeSlider'),

    toastContainer: document.getElementById('toastContainer'),
    shortcutsBtn: document.getElementById('shortcutsBtn'),
    shortcutsModal: document.getElementById('shortcutsModal'),
    closeShortcutsBtn: document.getElementById('closeShortcutsBtn'),
  };

  // --------------------------------------------------------------------------
  // 4. STORAGE & FORMATTING HELPERS
  // --------------------------------------------------------------------------
  function loadStoredArray(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveStoredArray(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch {
      // Ignore quota errors gracefully
    }
  }

  function loadStoredVolume() {
    try {
      const val = parseFloat(localStorage.getItem(STORAGE_KEYS.VOLUME));
      if (!Number.isNaN(val) && val >= 0 && val <= 1) return val;
    } catch {
      // ignore
    }
    return 0.8;
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function getTrackById(id) {
    return TRACKS.find((t) => t.id === id) || TRACKS[0];
  }

  function showToast(message, isError = false) {
    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' error' : ''}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  // --------------------------------------------------------------------------
  // 5. AUDIO PLAYBACK ENGINE
  // --------------------------------------------------------------------------
  function loadTrack(trackId, autoPlay = false) {
    const track = getTrackById(trackId);
    state.currentTrackId = track.id;

    audio.src = track.src;
    audio.load();

    updatePlayerUI(track);
    resetProgressUI(track.duration);
    highlightPlayingTracks();

    if (autoPlay) {
      playCurrent();
    }
  }

  function playCurrent() {
    if (!audio.src) {
      const track = getTrackById(state.currentTrackId);
      audio.src = track.src;
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          state.isPlaying = true;
          recordRecentlyPlayed(state.currentTrackId);
          updatePlayPauseButtons();
          highlightPlayingTracks();
          updateDocumentTitle();
        })
        .catch((err) => {
          state.isPlaying = false;
          updatePlayPauseButtons();
          highlightPlayingTracks();
          if (err.name !== 'AbortError') {
            showToast('Unable to play this audio track.', true);
          }
        });
    }
  }

  function pauseCurrent() {
    audio.pause();
    state.isPlaying = false;
    updatePlayPauseButtons();
    highlightPlayingTracks();
    updateDocumentTitle();
  }

  function togglePlayPause() {
    if (state.isPlaying) {
      pauseCurrent();
    } else {
      playCurrent();
    }
  }

  function playTrackFromList(trackId, customQueueIds = null) {
    if (Array.isArray(customQueueIds) && customQueueIds.length > 0) {
      state.queue = [...customQueueIds];
    }
    if (trackId === state.currentTrackId && audio.src) {
      togglePlayPause();
      return;
    }
    loadTrack(trackId, true);
  }

  function playNext(fromAutoplay = false) {
    if (fromAutoplay && state.repeatMode === 'one') {
      audio.currentTime = 0;
      playCurrent();
      return;
    }

    const queue = state.queue.length ? state.queue : TRACKS.map((t) => t.id);
    const currentIndex = queue.indexOf(state.currentTrackId);

    if (state.isShuffle && queue.length > 1) {
      let nextIdx = currentIndex;
      while (nextIdx === currentIndex) {
        nextIdx = Math.floor(Math.random() * queue.length);
      }
      loadTrack(queue[nextIdx], true);
      return;
    }

    const nextIndex = currentIndex + 1;
    if (nextIndex < queue.length) {
      loadTrack(queue[nextIndex], true);
    } else if (state.repeatMode === 'all' || !fromAutoplay) {
      loadTrack(queue[0], true);
    } else {
      // End of queue with repeat off
      pauseCurrent();
      audio.currentTime = 0;
      updateProgressDisplay(0, audio.duration || getTrackById(state.currentTrackId).duration);
    }
  }

  function playPrev() {
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }

    const queue = state.queue.length ? state.queue : TRACKS.map((t) => t.id);
    const currentIndex = queue.indexOf(state.currentTrackId);
    const prevIndex = currentIndex <= 0 ? queue.length - 1 : currentIndex - 1;
    loadTrack(queue[prevIndex], true);
  }

  function toggleShuffle() {
    state.isShuffle = !state.isShuffle;
    el.shuffleBtn.classList.toggle('active', state.isShuffle);
    el.shuffleBtn.setAttribute('aria-pressed', String(state.isShuffle));
    showToast(state.isShuffle ? 'Shuffle enabled' : 'Shuffle disabled');
  }

  function cycleRepeatMode() {
    const order = ['off', 'all', 'one'];
    const next = order[(order.indexOf(state.repeatMode) + 1) % order.length];
    state.repeatMode = next;

    el.repeatBtn.classList.toggle('active', next !== 'off');
    el.repeatOneBadge.classList.toggle('hidden', next !== 'one');

    const labels = {
      off: 'Repeat mode: off',
      all: 'Repeat mode: playlist',
      one: 'Repeat mode: current song',
    };
    el.repeatBtn.setAttribute('aria-label', labels[next]);
    showToast(labels[next]);
  }

  // Volume & Mute
  function setVolume(value) {
    const clamped = Math.max(0, Math.min(1, value));
    state.volume = clamped;
    audio.volume = clamped;
    el.volumeSlider.value = String(clamped);

    if (clamped === 0) {
      state.isMuted = true;
      audio.muted = true;
    } else {
      state.isMuted = false;
      audio.muted = false;
      try {
        localStorage.setItem(STORAGE_KEYS.VOLUME, String(clamped));
      } catch {
        // ignore
      }
    }
    updateVolumeUI();
  }

  function toggleMute() {
    state.isMuted = !state.isMuted;
    audio.muted = state.isMuted;
    if (!state.isMuted && audio.volume === 0) {
      setVolume(0.5);
    }
    updateVolumeUI();
  }

  function updateVolumeUI() {
    const muted = state.isMuted || audio.volume === 0;
    el.volHighIcon.classList.toggle('hidden', muted);
    el.volMuteIcon.classList.toggle('hidden', !muted);
    el.muteBtn.setAttribute('aria-pressed', String(muted));
    el.muteBtn.setAttribute('aria-label', muted ? 'Unmute audio' : 'Mute audio');
  }

  // --------------------------------------------------------------------------
  // 6. PROGRESS BAR SEEKING (CLICK & DRAG)
  // --------------------------------------------------------------------------
  function updateProgressDisplay(current, duration) {
    const total = Number.isFinite(duration) && duration > 0 ? duration : 1;
    const pct = Math.max(0, Math.min(100, (current / total) * 100));
    el.progressFill.style.width = `${pct}%`;
    el.progressThumb.style.left = `${pct}%`;
    el.currentTime.textContent = formatTime(current);
    el.totalDuration.textContent = formatTime(duration);
    el.progressBar.setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  function resetProgressUI(fallbackDuration) {
    el.progressFill.style.width = '0%';
    el.progressThumb.style.left = '0%';
    el.currentTime.textContent = '0:00';
    el.totalDuration.textContent = formatTime(fallbackDuration);
    el.progressBar.setAttribute('aria-valuenow', '0');
  }

  function seekToClientX(clientX) {
    const rect = el.progressBar.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const duration = Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : getTrackById(state.currentTrackId).duration;

    const targetTime = ratio * duration;
    updateProgressDisplay(targetTime, duration);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = targetTime;
    }
  }

  function bindProgressEvents() {
    el.progressBar.addEventListener('pointerdown', (e) => {
      state.isDraggingSeek = true;
      el.progressBar.classList.add('dragging');
      try {
        el.progressBar.setPointerCapture(e.pointerId);
      } catch {
        // Ignore for synthetic or non-capturable pointers
      }
      seekToClientX(e.clientX);
    });

    el.progressBar.addEventListener('pointermove', (e) => {
      if (!state.isDraggingSeek) return;
      seekToClientX(e.clientX);
    });

    const endDrag = (e) => {
      if (!state.isDraggingSeek) return;
      state.isDraggingSeek = false;
      el.progressBar.classList.remove('dragging');
      try {
        if (el.progressBar.hasPointerCapture(e.pointerId)) {
          el.progressBar.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
    };

    el.progressBar.addEventListener('pointerup', endDrag);
    el.progressBar.addEventListener('pointercancel', endDrag);
  }

  // --------------------------------------------------------------------------
  // 7. FAVORITES & RECENTLY PLAYED (localStorage)
  // --------------------------------------------------------------------------
  function isFavorite(trackId) {
    return state.favorites.includes(trackId);
  }

  function toggleFavorite(trackId) {
    const track = getTrackById(trackId);
    if (isFavorite(trackId)) {
      state.favorites = state.favorites.filter((id) => id !== trackId);
      showToast(`Removed "${track.title}" from Favorites`);
    } else {
      state.favorites = [trackId, ...state.favorites];
      showToast(`Added "${track.title}" to Favorites`);
    }
    saveStoredArray(STORAGE_KEYS.FAVORITES, state.favorites);
    syncFavoritesUI();
  }

  function syncFavoritesUI() {
    el.favoritesCountBadge.textContent = String(state.favorites.length);

    // Update player heart
    const favCurrent = isFavorite(state.currentTrackId);
    el.playerFavBtn.classList.toggle('is-favorite', favCurrent);
    el.playerFavBtn.setAttribute('aria-pressed', String(favCurrent));
    el.playerFavBtn.setAttribute(
      'aria-label',
      favCurrent ? 'Remove current song from favorites' : 'Add current song to favorites'
    );

    // Update all track row heart buttons
    document.querySelectorAll('.track-fav-btn').forEach((btn) => {
      const tid = btn.dataset.trackId;
      const fav = isFavorite(tid);
      btn.classList.toggle('is-favorite', fav);
      btn.setAttribute('aria-pressed', String(fav));
      btn.setAttribute('aria-label', fav ? 'Remove from favorites' : 'Add to favorites');
    });

    renderFavoritesView();
  }

  function recordRecentlyPlayed(trackId) {
    state.recent = [trackId, ...state.recent.filter((id) => id !== trackId)].slice(0, 8);
    saveStoredArray(STORAGE_KEYS.RECENT, state.recent);
    renderRecentlyPlayed();
  }

  // --------------------------------------------------------------------------
  // 8. UI RENDERING
  // --------------------------------------------------------------------------
  function setGreeting() {
    const hour = new Date().getHours();
    let greeting = 'Good evening';
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 18) greeting = 'Good afternoon';
    el.welcomeHeading.textContent = greeting;

    const totalSec = TRACKS.reduce((sum, t) => sum + t.duration, 0);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    el.featuredTotalDuration.textContent = `${mins} min ${secs} sec`;
  }

  function updatePlayerUI(track) {
    el.playerArt.src = track.art;
    el.playerArt.alt = `${track.title} album artwork`;
    el.playerTitle.textContent = track.title;
    el.playerArtist.textContent = track.artist;

    const fav = isFavorite(track.id);
    el.playerFavBtn.classList.toggle('is-favorite', fav);
    el.playerFavBtn.setAttribute('aria-pressed', String(fav));
    updateDocumentTitle();
  }

  function updatePlayPauseButtons() {
    el.playIcon.classList.toggle('hidden', state.isPlaying);
    el.pauseIcon.classList.toggle('hidden', !state.isPlaying);
    el.playPauseBtn.setAttribute('aria-label', state.isPlaying ? 'Pause' : 'Play');
  }

  function updateDocumentTitle() {
    const track = getTrackById(state.currentTrackId);
    document.title = state.isPlaying
      ? `${track.title} — ${track.artist} | SONORA`
      : 'SONORA — Premium Music Player';
  }

  function createTrackRow(track, index, queueIds) {
    const row = document.createElement('div');
    row.className = 'track-row';
    row.setAttribute('role', 'listitem');
    row.dataset.trackId = track.id;

    const isCurrent = track.id === state.currentTrackId;
    if (isCurrent) row.classList.add('playing');

    const fav = isFavorite(track.id);

    row.innerHTML = `
      <button class="track-num-btn" aria-label="Play ${track.title} by ${track.artist}">
        ${
          isCurrent
            ? `<span class="eq-bars ${state.isPlaying ? '' : 'paused'}" aria-hidden="true"><span></span><span></span><span></span></span>`
            : `<span>${index + 1}</span>`
        }
      </button>
      <img src="${track.art}" alt="${track.title} artwork" class="track-art" />
      <div class="track-info">
        <div class="track-title">${track.title}</div>
        <div class="track-artist">${track.artist}</div>
      </div>
      <span class="track-genre">${track.genre}</span>
      <button class="icon-btn fav-btn track-fav-btn ${fav ? 'is-favorite' : ''}" data-track-id="${track.id}" aria-label="${fav ? 'Remove from favorites' : 'Add to favorites'}" aria-pressed="${fav}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.35-9.5-9.5C1.1 7.8 3.6 4.5 7 4.5c2 0 3.7 1 5 2.5 1.3-1.5 3-2.5 5-2.5 3.4 0 5.9 3.3 4.5 7-2 5.15-9.5 9.5-9.5 9.5z" stroke-linejoin="round"/></svg>
      </button>
      <span class="track-duration">${formatTime(track.duration)}</span>
    `;

    const playTrigger = () => playTrackFromList(track.id, queueIds);
    row.querySelector('.track-num-btn').addEventListener('click', playTrigger);
    row.querySelector('.track-info').addEventListener('click', playTrigger);
    row.querySelector('.track-art').addEventListener('click', playTrigger);
    row.querySelector('.track-fav-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(track.id);
    });

    return row;
  }

  function renderTrackList(container, tracks, queueIds = null) {
    container.innerHTML = '';
    const q = queueIds || tracks.map((t) => t.id);
    tracks.forEach((track, idx) => {
      container.appendChild(createTrackRow(track, idx, q));
    });
  }

  function renderSidebarPlaylists() {
    el.sidebarPlaylists.innerHTML = '';
    PLAYLISTS.forEach((pl) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.className = 'nav-item';
      btn.dataset.playlistId = pl.id;
      btn.innerHTML = `
        <span class="playlist-dot" style="background:${pl.color}"></span>
        <span>${pl.name}</span>
      `;
      btn.addEventListener('click', () => openPlaylistView(pl.id));
      li.appendChild(btn);
      el.sidebarPlaylists.appendChild(li);
    });
  }

  function renderRecentlyPlayed() {
    el.recentlyPlayedGrid.innerHTML = '';
    const validIds = state.recent.filter((id) => TRACKS.some((t) => t.id === id));

    if (validIds.length === 0) {
      el.clearRecentBtn.classList.add('hidden');
      el.recentlyPlayedGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; padding: 26px 16px;">
          <h3>No listening history yet</h3>
          <p>Press play on any track below to start building your recently played queue.</p>
        </div>
      `;
      return;
    }

    el.clearRecentBtn.classList.remove('hidden');
    validIds.slice(0, 4).forEach((id) => {
      const track = getTrackById(id);
      const chip = document.createElement('button');
      chip.className = `recent-chip${track.id === state.currentTrackId ? ' playing' : ''}`;
      chip.dataset.trackId = track.id;
      chip.innerHTML = `
        <img src="${track.art}" alt="${track.title} artwork" />
        <div class="recent-chip-meta">
          <div class="recent-chip-title">${track.title}</div>
          <div class="recent-chip-artist">${track.artist}</div>
        </div>
      `;
      chip.addEventListener('click', () => playTrackFromList(track.id, validIds));
      el.recentlyPlayedGrid.appendChild(chip);
    });
  }

  function renderPlaylistCards() {
    el.playlistCardsGrid.innerHTML = '';
    PLAYLISTS.forEach((pl) => {
      const card = document.createElement('article');
      card.className = 'media-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open playlist ${pl.name}`);
      card.innerHTML = `
        <div class="card-art-wrap">
          <img src="${pl.cover}" alt="${pl.name} playlist artwork" class="card-art" />
          <button class="card-play-fab" aria-label="Play ${pl.name}">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <div class="card-title">${pl.name}</div>
        <div class="card-subtitle">${pl.trackIds.length} tracks</div>
      `;

      card.addEventListener('click', () => openPlaylistView(pl.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPlaylistView(pl.id);
        }
      });
      card.querySelector('.card-play-fab').addEventListener('click', (e) => {
        e.stopPropagation();
        playTrackFromList(pl.trackIds[0], pl.trackIds);
      });

      el.playlistCardsGrid.appendChild(card);
    });
  }

  function renderDiscoverGrid() {
    el.discoverGrid.innerHTML = '';
    const filtered = state.discoverGenre === 'All'
      ? TRACKS
      : TRACKS.filter((t) => t.genre === state.discoverGenre);

    const qIds = filtered.map((t) => t.id);
    filtered.forEach((track) => {
      const card = document.createElement('article');
      card.className = `media-card${track.id === state.currentTrackId ? ' playing' : ''}`;
      card.dataset.trackId = track.id;
      card.innerHTML = `
        <div class="card-art-wrap">
          <img src="${track.art}" alt="${track.title} artwork" class="card-art" />
          <button class="card-play-fab" aria-label="Play ${track.title}">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <div class="card-title">${track.title}</div>
        <div class="card-subtitle">${track.artist} • ${track.genre}</div>
      `;
      card.addEventListener('click', () => playTrackFromList(track.id, qIds));
      el.discoverGrid.appendChild(card);
    });
  }

  function renderFavoritesView() {
    const favTracks = state.favorites
      .map((id) => TRACKS.find((t) => t.id === id))
      .filter(Boolean);

    if (favTracks.length === 0) {
      el.playFavoritesBtn.classList.add('hidden');
      el.favoritesList.innerHTML = `
        <div class="empty-state">
          <h3>No favorite songs yet</h3>
          <p>Tap the heart icon on any track to save it here. Your favorites persist automatically.</p>
          <button class="btn-primary btn-sm" id="exploreFromFavBtn">Explore Tracks</button>
        </div>
      `;
      const btn = document.getElementById('exploreFromFavBtn');
      if (btn) btn.addEventListener('click', () => switchView('discover'));
      return;
    }

    el.playFavoritesBtn.classList.remove('hidden');
    renderTrackList(el.favoritesList, favTracks);
  }

  function openPlaylistView(playlistId) {
    const pl = PLAYLISTS.find((p) => p.id === playlistId);
    if (!pl) return;
    state.activePlaylistId = pl.id;

    el.playlistDetailCover.src = pl.cover;
    el.playlistDetailCover.alt = `${pl.name} playlist cover`;
    el.playlistDetailTitle.textContent = pl.name;
    el.playlistDetailDesc.textContent = pl.description;

    const plTracks = pl.trackIds.map((id) => getTrackById(id));
    renderTrackList(el.playlistDetailTracks, plTracks, pl.trackIds);

    el.playPlaylistBtn.onclick = () => playTrackFromList(pl.trackIds[0], pl.trackIds);
    switchView('playlist', pl.id);
  }

  function highlightPlayingTracks() {
    // Re-render lightweight track-row indicators
    document.querySelectorAll('.track-row').forEach((row) => {
      const tid = row.dataset.trackId;
      const isCurrent = tid === state.currentTrackId;
      row.classList.toggle('playing', isCurrent);

      const numBtn = row.querySelector('.track-num-btn');
      if (numBtn) {
        if (isCurrent) {
          numBtn.innerHTML = `<span class="eq-bars ${state.isPlaying ? '' : 'paused'}" aria-hidden="true"><span></span><span></span><span></span></span>`;
        } else {
          // Restore index from sibling order
          const idx = Array.from(row.parentElement.children).indexOf(row);
          numBtn.innerHTML = `<span>${idx + 1}</span>`;
        }
      }
    });

    document.querySelectorAll('.recent-chip, .media-card[data-track-id]').forEach((node) => {
      node.classList.toggle('playing', node.dataset.trackId === state.currentTrackId);
    });
  }

  // --------------------------------------------------------------------------
  // 9. NAVIGATION & SEARCH
  // --------------------------------------------------------------------------
  function switchView(viewName, playlistId = null) {
    state.activeView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    el.navItems.forEach((item) => {
      const active = item.dataset.view === viewName;
      item.classList.toggle('active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });

    document.querySelectorAll('#sidebarPlaylists .nav-item').forEach((item) => {
      item.classList.toggle('active', viewName === 'playlist' && item.dataset.playlistId === playlistId);
    });

    closeMobileSidebar();
  }

  function handleSearch(query) {
    const trimmed = query.trim();
    state.searchQuery = trimmed;
    el.clearSearchBtn.classList.toggle('hidden', trimmed.length === 0);

    if (!trimmed) {
      if (state.activeView === 'search') {
        switchView('home');
      }
      return;
    }

    const q = trimmed.toLowerCase();
    const matchedTracks = TRACKS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.genre.toLowerCase().includes(q)
    );
    const matchedPlaylists = PLAYLISTS.filter((p) => p.name.toLowerCase().includes(q));

    switchView('search');
    el.searchResultsContainer.innerHTML = '';

    if (matchedTracks.length === 0 && matchedPlaylists.length === 0) {
      el.searchResultsContainer.innerHTML = `
        <div class="empty-state">
          <h3>No results for "${trimmed}"</h3>
          <p>Try searching by song title, artist name, genre, or playlist name.</p>
          <button class="btn-glass" id="resetSearchEmptyBtn">Clear search</button>
        </div>
      `;
      const btn = document.getElementById('resetSearchEmptyBtn');
      if (btn) btn.addEventListener('click', clearSearch);
      return;
    }

    if (matchedTracks.length > 0) {
      const section = document.createElement('section');
      section.className = 'content-section';
      section.innerHTML = `<h2 class="section-title" style="margin-bottom:14px;">Songs (${matchedTracks.length})</h2>`;
      const list = document.createElement('div');
      list.className = 'track-list';
      list.setAttribute('role', 'list');
      renderTrackList(list, matchedTracks);
      section.appendChild(list);
      el.searchResultsContainer.appendChild(section);
    }

    if (matchedPlaylists.length > 0) {
      const section = document.createElement('section');
      section.className = 'content-section';
      section.innerHTML = `<h2 class="section-title" style="margin-bottom:14px;">Playlists (${matchedPlaylists.length})</h2>`;
      const grid = document.createElement('div');
      grid.className = 'cards-grid';
      matchedPlaylists.forEach((pl) => {
        const card = document.createElement('article');
        card.className = 'media-card';
        card.innerHTML = `
          <div class="card-art-wrap">
            <img src="${pl.cover}" alt="${pl.name} artwork" class="card-art" />
          </div>
          <div class="card-title">${pl.name}</div>
          <div class="card-subtitle">${pl.trackIds.length} tracks</div>
        `;
        card.addEventListener('click', () => openPlaylistView(pl.id));
        grid.appendChild(card);
      });
      section.appendChild(grid);
      el.searchResultsContainer.appendChild(section);
    }
  }

  function clearSearch() {
    el.searchInput.value = '';
    handleSearch('');
    el.searchInput.focus();
  }

  // Mobile Sidebar
  function openMobileSidebar() {
    el.sidebar.classList.add('open');
    el.sidebarBackdrop.classList.add('visible');
    el.openSidebarBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove('open');
    el.sidebarBackdrop.classList.remove('visible');
    el.openSidebarBtn.setAttribute('aria-expanded', 'false');
  }

  // --------------------------------------------------------------------------
  // 10. EVENT LISTENERS & KEYBOARD SHORTCUTS
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Audio Events
    audio.addEventListener('loadedmetadata', () => {
      if (!state.isDraggingSeek) {
        updateProgressDisplay(audio.currentTime, audio.duration);
      }
    });

    audio.addEventListener('timeupdate', () => {
      if (!state.isDraggingSeek) {
        updateProgressDisplay(audio.currentTime, audio.duration);
      }
    });

    audio.addEventListener('ended', () => {
      playNext(true);
    });

    audio.addEventListener('error', () => {
      state.isPlaying = false;
      updatePlayPauseButtons();
      highlightPlayingTracks();
      showToast('Audio file could not be loaded.', true);
    });

    // Player Controls
    el.playPauseBtn.addEventListener('click', togglePlayPause);
    el.nextBtn.addEventListener('click', () => playNext(false));
    el.prevBtn.addEventListener('click', playPrev);
    el.shuffleBtn.addEventListener('click', toggleShuffle);
    el.repeatBtn.addEventListener('click', cycleRepeatMode);
    el.playerFavBtn.addEventListener('click', () => toggleFavorite(state.currentTrackId));

    el.volumeSlider.addEventListener('input', (e) => {
      setVolume(parseFloat(e.target.value));
    });
    el.muteBtn.addEventListener('click', toggleMute);

    bindProgressEvents();

    // Navigation
    el.navItems.forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.querySelectorAll('[data-jump-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.jumpView));
    });

    // Featured & Section Actions
    el.playFeaturedBtn.addEventListener('click', () => {
      const allIds = TRACKS.map((t) => t.id);
      playTrackFromList(allIds[0], allIds);
    });

    el.shuffleFeaturedBtn.addEventListener('click', () => {
      if (!state.isShuffle) toggleShuffle();
      const randomTrack = TRACKS[Math.floor(Math.random() * TRACKS.length)];
      playTrackFromList(randomTrack.id, TRACKS.map((t) => t.id));
    });

    el.playLibraryBtn.addEventListener('click', () => {
      const allIds = TRACKS.map((t) => t.id);
      playTrackFromList(allIds[0], allIds);
    });

    el.playFavoritesBtn.addEventListener('click', () => {
      if (state.favorites.length > 0) {
        playTrackFromList(state.favorites[0], state.favorites);
      }
    });

    el.clearRecentBtn.addEventListener('click', () => {
      state.recent = [];
      saveStoredArray(STORAGE_KEYS.RECENT, []);
      renderRecentlyPlayed();
      showToast('Recently played cleared');
    });

    // Discover Genre Filters
    el.genreFilters.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.discoverGenre = pill.dataset.genre;
        el.genreFilters.querySelectorAll('.filter-pill').forEach((p) => {
          const active = p === pill;
          p.classList.toggle('active', active);
          p.setAttribute('aria-selected', String(active));
        });
        renderDiscoverGrid();
      });
    });

    // Search
    el.searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
    el.clearSearchBtn.addEventListener('click', clearSearch);

    // Mobile Sidebar
    el.openSidebarBtn.addEventListener('click', openMobileSidebar);
    el.closeSidebarBtn.addEventListener('click', closeMobileSidebar);
    el.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    // Shortcuts Modal
    el.shortcutsBtn.addEventListener('click', () => el.shortcutsModal.classList.remove('hidden'));
    el.closeShortcutsBtn.addEventListener('click', () => el.shortcutsModal.classList.add('hidden'));
    el.shortcutsModal.addEventListener('click', (e) => {
      if (e.target === el.shortcutsModal) el.shortcutsModal.classList.add('hidden');
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      const isTyping =
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        (document.activeElement && document.activeElement.isContentEditable);

      if (e.key === 'Escape' && !el.shortcutsModal.classList.contains('hidden')) {
        el.shortcutsModal.classList.add('hidden');
        return;
      }

      if (isTyping) return;

      if (e.code === 'Space') {
        // Avoid double-firing if user pressed Space on a focused button
        if (activeTag === 'BUTTON') return;
        e.preventDefault();
        togglePlayPause();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        const dur = Number.isFinite(audio.duration) ? audio.duration : getTrackById(state.currentTrackId).duration;
        audio.currentTime = Math.min(dur, audio.currentTime + 5);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        audio.currentTime = Math.max(0, audio.currentTime - 5);
      } else if (e.code === 'ArrowUp') {
        e.preventDefault();
        setVolume(state.volume + 0.1);
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        setVolume(state.volume - 0.1);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 11. INITIALIZATION
  // --------------------------------------------------------------------------
  function init() {
    setGreeting();
    setVolume(state.volume);
    renderSidebarPlaylists();
    renderRecentlyPlayed();
    renderTrackList(el.trendingTracksList, TRACKS.slice(0, 6), TRACKS.map((t) => t.id));
    renderPlaylistCards();
    renderDiscoverGrid();
    renderTrackList(el.libraryTracksList, TRACKS);
    syncFavoritesUI();
    loadTrack(TRACKS[0].id, false);
    bindEvents();
  }

  init();
})();

