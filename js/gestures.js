// Click-and-drag scrolling on desktop, pull-to-refresh, and swipe to go back from a game profile.

// Click-and-drag horizontal scrolling (desktop mouse only)
// Touch already pans these regions natively via the browser, so this only
// listens for real mouse input, mousedown/mousemove/mouseup never fire
// for touch interaction in modern browsers, so it can't conflict with or
// double-handle touch scrolling.
function enableDragToScroll(el){
  if(!el) return;
  let isDown = false;
  let moved = false;
  let startX = 0;
  let startScrollLeft = 0;

  el.addEventListener('mousedown', (e) => {
    if(e.button !== 0) return; // left button only
    if(el.classList.contains('editing') || el.classList.contains('blades')) return; // reordering console tabs, and the console blades, use their own drag
    isDown = true;
    moved = false;
    startX = e.pageX;
    startScrollLeft = el.scrollLeft;
    el.classList.add('dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    const dx = e.pageX - startX;
    if(!moved && Math.abs(dx) > 3) moved = true; // small threshold so plain clicks still work
    if(moved){
      el.scrollLeft = startScrollLeft - dx;
      e.preventDefault();
    }
  });

  window.addEventListener('mouseup', () => {
    if(!isDown) return;
    isDown = false;
    el.classList.remove('dragging');
    if(moved){
      // A drag ending over a row/header would otherwise also fire a
      // native click right after (opening the game modal, sorting the
      // column, etc.), swallow just that one click.
      const suppressClick = (e) => { e.stopPropagation(); e.preventDefault(); };
      el.addEventListener('click', suppressClick, { capture: true, once: true });
      setTimeout(() => el.removeEventListener('click', suppressClick, { capture: true }), 0);
    }
  });
}
enableDragToScroll($('#system-chips')); // the console-name chips above the library / beaten-by-year lists

// Custom pull-to-refresh: refreshes app data instead of the browser doing
// a full native page reload (which was resetting in-memory state and
// looking like it signed you out of RetroAchievements).
(function(){
  let touchStartY = 0;
  let pulling = false;
  let currentPull = 0;
  const PULL_THRESHOLD = 40;
  const MAX_PULL = 56;
  const EDGE = 90; // a pull only starts when the finger lands this close to the top of the screen (px)

  const indicator = document.createElement('div');
  indicator.className = 'pull-refresh-indicator';
  indicator.textContent = 'Pull to refresh';
  document.body.insertBefore(indicator, document.body.firstChild);

  // dataset.gameId is always text ("123") but the app's own game data keys on the real value
  // (123), so find the game's real id first or the profile can't match it to its progress and awards.
  const resolveGameId = (idText) => {
    const hit = libraryData.find(g => String(g.GameID) === idText)
      || recentGamesData.find(g => String(g.GameID) === idText);
    if(hit) return hit.GameID;
    return /^\d+$/.test(idText) ? Number(idText) : idText;
  };
  // A game tracked by hand has an id of its own that RetroAchievements has never heard of, so there is nothing to ask.
  const onRa = (gameId) => {
    const g = libraryData.find(x => x.GameID === gameId);
    return typeof gameId === 'number' && gameId > 0 && !(g && g.customConsole);
  };

  async function refreshOpenGameProfile(idText){
    const gameId = resolveGameId(idText);
    if(!onRa(gameId)) return;
    let fresh;
    try{
      // One call for just this game: current progress, award status, achievement list and playtime.
      fresh = await raFetch('API_GetGameInfoAndUserProgress.php', { g: gameId, a: 1 });
    }catch(e){
      console.error('Game refresh failed:', e);
      return; // offline / proxy trouble: leave the profile exactly as it was
    }
    if(!fresh || fresh.ID === undefined && fresh.Title === undefined) return;

    // Update this game's entry in place (same fields the full library load fills in).
    const maxPossible = Number(fresh.NumAchievements ?? 0);
    const numAwarded = Number(fresh.NumAwardedToUser ?? 0);
    const numAwardedHC = Number(fresh.NumAwardedToUserHardcore ?? 0);
    const idx = libraryData.findIndex(g => g.GameID === gameId);
    if(idx !== -1){
      const old = libraryData[idx];
      libraryData[idx] = {
        ...old,
        MaxPossible: maxPossible || old.MaxPossible,
        NumAwarded: numAwarded,
        NumAwardedHardcore: numAwardedHC,
        HighestAwardKind: fresh.HighestAwardKind ?? null,
        HighestAwardDate: fresh.HighestAwardDate ?? null,
        pct: maxPossible ? Math.round((numAwarded / maxPossible) * 100) : 0,
      };
    }
    const rIdx = recentGamesData.findIndex(g => g.GameID === gameId);
    if(rIdx !== -1){
      recentGamesData[rIdx] = {
        ...recentGamesData[rIdx],
        NumPossibleAchievements: maxPossible || recentGamesData[rIdx].NumPossibleAchievements,
        NumAchieved: numAwarded,
        NumAchievedHardcore: numAwardedHC,
      };
    }

    // Drop what's cached for this game so the profile draws fresh details, achievements and playtime.
    delete gameExtendedCache[gameId];
    try{ await window.storage.delete(`ra-gameinfo:${gameId}`, false); }catch(e){ /* nothing cached */ }
    if(fresh.Achievements){
      achievementsListCache[gameId] = Object.values(fresh.Achievements)
        .sort((a, b) => (a.DisplayOrder ?? 0) - (b.DisplayOrder ?? 0));
    }else{
      delete achievementsListCache[gameId];
      try{ await window.storage.delete(achCacheKey(gameId), false); }catch(e){ /* nothing stored */ }
    }
    try{ await getEstimatedHours(gameId, true); }catch(e){ console.error('Playtime refresh failed:', e); }

    // Keep the screens behind the profile in step with the new numbers.
    try{ renderRecentGames(recentGamesData); }catch(e){ console.error(e); }
    try{ renderLibrary(); }catch(e){ console.error(e); }
    try{ renderBacklog(); }catch(e){ console.error(e); }
    try{ renderByYear(); }catch(e){ console.error(e); }

    const card = $('#modal-card');
    if(!profileOpen() || card.dataset.gameId !== String(gameId)) return; // closed or moved to another game meanwhile
    const openPanels = openProfilePanelIds(); // sections to expand again after the redraw
    stopWalkthroughPlayers(); // saves the watch position before the profile is redrawn
    await openGameModal(gameId, { restorePanels: openPanels });
  }

  // While you're playing (RetroAchievements has fresh rich presence for you), every 15 seconds the app asks
  // RetroAchievements for your recent unlocks (one small request). Nothing is redrawn unless there is a new one. When there is, the game it belongs to is brought up
  // to date (its count, percentage and award) on Last Played, the Library and the Backlog, Recent unlocks shows it, the
  // Achievement Tracker and your points catch up, and an open profile for that game updates where you are. Called from
  // now-playing.js.
  let liveBusy = false; // a slow answer from RA shouldn't have the next check start on top of it
  window.liveCheck = async function(){
    if(liveBusy || !creds) return;
    liveBusy = true;
    try{ await liveCheckOnce(); }catch(e){ console.error('Live check failed:', e); }finally{ liveBusy = false; }
  };
  const unlockKey = a => a.AchievementID + ':' + a.Date + ':' + Number(a.HardcoreMode || 0);
  async function liveCheckOnce(){
    // Only the unlocks since the last check that got an answer, plus 2 minutes of overlap so none fall in a gap
    // (a failed check or the app being in the background just makes the next window longer). When there's nothing
    // to go from yet, the full 3 days Recent unlocks shows are asked for once.
    const askedAt = Date.now();
    const since = window.shownUnlockKeys ? window.unlocksCheckedAt : 0;
    const minutes = since ? Math.min(4320, Math.ceil((askedAt - since) / 60000) + 2) : 4320;
    let list;
    try{ list = await raFetch('API_GetUserRecentAchievements.php', { m: minutes }); }catch(e){ return; }
    if(!Array.isArray(list)) return;
    window.unlocksCheckedAt = askedAt;
    // What Recent unlocks shows now (renderUnlocks keeps it), so an unlock made before the first check still counts.
    if(!window.shownUnlockKeys){ renderUnlocks(list); return; } // nothing shown yet to compare with: this is the starting point
    const before = new Set(window.shownUnlockKeys);
    const fresh = list.filter(a => !before.has(unlockKey(a)));
    if(!fresh.length) return;

    // a short answer only has the new ones, so they go on top of what Recent unlocks already shows
    const merged = minutes >= 4320 ? list
      : fresh.concat(unlocksLast || []).sort((a, b) => String(b.Date).localeCompare(String(a.Date)));
    renderUnlocks(merged);
    try{ achTracker.addUnlocks(fresh); }catch(e){}
    const gameIds = [...new Set(fresh.map(a => Number(a.GameID)).filter(n => n > 0))];
    for(const gameId of gameIds){
      try{ await liveUpdateGame(gameId); }catch(e){ console.error('Live update failed for game', gameId, e); }
    }
    try{
      const points = await raFetch('API_GetUserPoints.php', {});
      if(points){ userPoints = points; if(lastProfile) renderProfile(lastProfile); }
    }catch(e){}
    try{ renderRecentGames(recentGamesData); }catch(e){}
    renderLibraryViews();
  }

  // Brings one game up to date after a new unlock: its numbers and award everywhere, and its profile if it is open.
  async function liveUpdateGame(gameId){
    const idText = String(gameId);
    const fresh = await raFetch('API_GetGameInfoAndUserProgress.php', { g: gameId, a: 1 });
    if(!fresh || fresh.NumAwardedToUser === undefined) return;
    const maxPossible = Number(fresh.NumAchievements ?? 0);
    const numAwarded = Number(fresh.NumAwardedToUser ?? 0);
    const numAwardedHC = Number(fresh.NumAwardedToUserHardcore ?? 0);
    const awardNow = fresh.HighestAwardKind ?? null;

    const lib0 = libraryData.find(g => g.GameID === gameId);
    const awardChanged = !!lib0 && awardNow !== (lib0.HighestAwardKind ?? null);
    if(lib0){
      const i = libraryData.indexOf(lib0);
      const total = maxPossible || lib0.MaxPossible;
      libraryData[i] = { ...lib0, MaxPossible: total, NumAwarded: numAwarded, NumAwardedHardcore: numAwardedHC,
        HighestAwardKind: awardNow, HighestAwardDate: fresh.HighestAwardDate ?? null,
        pct: total ? Math.round((numAwarded / total) * 100) : 0 };
    }
    const rIdx = recentGamesData.findIndex(g => g.GameID === gameId);
    if(rIdx !== -1) recentGamesData[rIdx] = { ...recentGamesData[rIdx], NumAchieved: numAwarded, NumAchievedHardcore: numAwardedHC,
      NumPossibleAchievements: maxPossible || recentGamesData[rIdx].NumPossibleAchievements };

    if(fresh.Achievements){
      const list = Object.values(fresh.Achievements).sort((a, b) => (a.DisplayOrder ?? 0) - (b.DisplayOrder ?? 0));
      try{ attachAchievementTypes(list, await getGameExtended(gameId)); }catch(e){}
      achievementsListCache[gameId] = list;
      try{ await storeAchList(gameId, list); }catch(e){}
    }
    delete gameExtendedCache[gameId];
    try{ await window.storage.delete(`ra-gameinfo:${gameId}`, false); }catch(e){}

    const card = $('#modal-card');
    if(!profileOpen() || !card || card.dataset.gameId !== idText) return;
    // Just beaten or mastered: the profile is drawn again so its badge says so, with the sections you had open.
    if(awardChanged){
      const openPanels = openProfilePanelIds();
      stopWalkthroughPlayers();
      await openGameModal(gameId, { restorePanels: openPanels });
      return;
    }
    // Otherwise only the numbers and the two achievement lists change; the rest of the profile stays as it is.
    const hc = statsMode === 'hardcore';
    const earnedNow = hc ? numAwardedHC : numAwarded;
    const total = maxPossible || (lib0 && lib0.MaxPossible) || 0;
    // The Achievements card at the top: count, percent and bar. The badge goes from NOT STARTED to IN PROGRESS
    // with the first unlock in this mode.
    const stat = card.querySelector('.gp-stats .gp-stat');
    if(stat && total){
      const pctNow = Math.round((earnedNow / total) * 100);
      const big = stat.querySelector('.gp-big');
      const pctEl = stat.querySelector('.gp-pct');
      const bar = stat.querySelector('.gp-bar b');
      if(big) big.textContent = `${earnedNow}/${total}`;
      if(pctEl) pctEl.textContent = `${pctNow}%`;
      if(bar) bar.style.width = `${pctNow}%`;
    }
    const badge = card.querySelector('.gp-status .gp-badge.muted');
    if(badge && earnedNow && badge.textContent !== 'In progress') badge.textContent = 'In progress';

    const list = achievementsListCache[gameId];
    const achWrap = card.querySelector('#modal-achievements');
    if(achWrap && list && achWrap.style.display !== 'none' && openAchievementsGameId != null && !achState(gameId).reorderMode){
      renderAchWrapContent(achWrap, gameId);
    }
    const beatenWrap = card.querySelector('#modal-beaten-achievements');
    if(beatenWrap && list && beatenWrap.style.display !== 'none' && openBeatenAchievementsGameId != null){
      beatenWrap.innerHTML = renderBeatenAchievementsList(list, hc);
    }
  }

  // The game profile is a full-screen overlay that scrolls itself (#modal-backdrop),
  // so pulling down there is measured against its own scrollTop instead of the window's.
  let profileMode = false;
  const profileEl = () => $('#modal-backdrop');
  const profileOpen = () => profileEl().classList.contains('open');
  // True if the touch began inside something that is itself scrolled down (a nested list), so
  // pulling down should scroll that list rather than refresh.
  const insideScrolledChild = (node) => {
    for(let el = node; el && el !== profileEl(); el = el.parentElement){
      if(el.scrollTop > 1) return true;
    }
    return false;
  };

  // Controller X button: the same refresh a pull-down does, without the pulling.
  let padRefreshing = false;
  window.padRefresh = () => {
    if(padRefreshing || !creds) return;
    let job;
    const onProfile = profileOpen() && $('#modal-card').dataset.gameId;
    if(onProfile){
      job = refreshOpenGameProfile($('#modal-card').dataset.gameId);
    }else if(!profileOpen() && $('#dashboard').style.display === 'block'){
      job = loadAll({ forceRecentPlaytime: true });
    }else{
      return;
    }
    padRefreshing = true;
    indicator.classList.toggle('over-profile', !!onProfile);
    indicator.textContent = 'Refreshing…';
    indicator.style.height = '32px';
    Promise.resolve(job).catch(() => {}).finally(() => {
      padRefreshing = false;
      indicator.style.height = '0px';
      indicator.classList.remove('over-profile');
    });
  };

  document.addEventListener('touchstart', (e) => {
    profileMode = false;
    const nearTop = e.touches.length === 1 && e.touches[0].clientY <= EDGE;
    if(profileOpen()){
      const card = $('#modal-card');
      pulling = !!creds && !!card.dataset.gameId && nearTop
        && e.touches.length === 1
        && profileEl().contains(e.target)
        && profileEl().scrollTop <= 1 // <=1: scroll offsets can be fractional on scaled screens
        && !insideScrolledChild(e.target);
      profileMode = pulling;
    }else{
      pulling = nearTop && window.scrollY === 0 && !!creds && $('#dashboard').style.display === 'block' && !e.target.closest('#dropdown-menu');
    }
    if(pulling) touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if(!pulling) return;
    // An achievement being dragged to a new position (reorder) has already claimed this gesture.
    if(e.defaultPrevented){ pulling = false; currentPull = 0; indicator.style.height = '0px'; return; }
    const atTop = profileMode ? profileEl().scrollTop <= 1 : window.scrollY === 0;
    const delta = e.touches[0].clientY - touchStartY;
    if(delta > 0 && atTop){
      currentPull = Math.min(delta, MAX_PULL);
      indicator.classList.toggle('over-profile', profileMode);
      indicator.style.height = currentPull + 'px';
      indicator.textContent = currentPull > PULL_THRESHOLD ? 'Release to refresh' : 'Pull to refresh';
    }
  }, { passive: true });

  document.addEventListener('touchend', () => {
    if(!pulling) return;
    pulling = false;
    const wasProfile = profileMode;
    profileMode = false;
    if(currentPull > PULL_THRESHOLD){
      indicator.textContent = 'Refreshing…';
      let job;
      if(wasProfile && profileOpen()){
        // Refresh just this game (one API call, not the whole library) and redraw its profile.
        job = refreshOpenGameProfile($('#modal-card').dataset.gameId);
      }else{
        job = loadAll({ forceRecentPlaytime: true });
      }
      Promise.resolve(job).catch(() => {}).finally(() => {
        indicator.style.height = '0px';
        indicator.classList.remove('over-profile');
      });
    } else {
      indicator.style.height = '0px';
      indicator.classList.remove('over-profile');
    }
    currentPull = 0;
  }, { passive: true });
})();

// Swipe left or right on the game profile to go back to where you came from. The profile is a
// full-screen layer over the page, so closing it drops you back on the tab you opened it from.
(function(){
  const MIN_DISTANCE = 80; // px
  const MAX_TIME = 700;    // ms, so a slow drag isn't mistaken for a swipe
  const profile = $('#modal-backdrop');
  let start = null;

  // Leave alone anything that needs sideways movement itself: form fields, the video player,
  // achievement reordering, and lists that scroll horizontally.
  function ignoresSwipe(target){
    if(target.closest('input, textarea, select, iframe, .yt-player-wrap')) return true;
    const row = target.closest('.ach-row');
    if(row && row.querySelector('.ach-reorder-controls')) return true;
    if(target.closest('.ach-tiles.reordering')) return true;
    for(let el = target; el && el !== profile; el = el.parentElement){
      const overflowX = getComputedStyle(el).overflowX;
      if((overflowX === 'auto' || overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 1) return true;
    }
    return false;
  }
  const pageIsZoomed = () => window.visualViewport && window.visualViewport.scale > 1.05;

  profile.addEventListener('touchstart', (e) => {
    start = null;
    if(e.touches.length !== 1 || pageIsZoomed() || ignoresSwipe(e.target)) return;
    start = { x: e.touches[0].clientX, y: e.touches[0].clientY, time: Date.now() };
  }, { passive: true });
  profile.addEventListener('touchmove', (e) => {
    // A second finger (pinch) or a drag already claimed by reordering cancels the swipe.
    if(e.touches.length > 1 || e.defaultPrevented) start = null;
  }, { passive: true });
  profile.addEventListener('touchend', (e) => {
    if(!start) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const quick = Date.now() - start.time < MAX_TIME;
    start = null;
    if(quick && Math.abs(dx) >= MIN_DISTANCE && Math.abs(dy) < Math.abs(dx) * 0.5) closeGameModal();
  }, { passive: true });
})();
