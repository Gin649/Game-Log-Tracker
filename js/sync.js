// Loading the library from RA, connect/disconnect, and the casual/hardcore toggle.

const dashCacheKey = () => `ra-dash:${raUserKey()}`;

async function loadDashCache(){
  try{
    const r = await window.storage.get(dashCacheKey(), false);
    return r && r.value ? JSON.parse(r.value) : null;
  }catch(e){
    return null;
  }
}

async function saveDashCache(dash){
  try{ await window.storage.set(dashCacheKey(), JSON.stringify(dash), false); }
  catch(e){ /* non-fatal */ }
}

// Turns RA's completion-progress results into libraryData, then adds the manually-added
// games that haven't shown up on RA yet.
async function buildLibraryFromProgress(results){
  libraryData = results.map(g => ({
    ...g,
    pct: Number(g.MaxPossible) ? Math.round((Number(g.NumAwarded)/Number(g.MaxPossible))*100) : 0,
    lastPlayed: g.LastPlayed || g.MostRecentAwardedDate || null,
  }));

  // The completion-progress list only knows when a game last earned an achievement, not when
  // it was last played, so a session with no unlocks never moved a game up the Library. The
  // recently-played list (the one Overview uses) has the real play time, so take whichever
  // date is newer. Dates are stored in one format so the column sorts correctly.
  const recentPlayed = new Map(recentGamesData.map(r => [String(r.GameID), r.LastPlayed]));
  libraryData.forEach(g => {
    const a = parseRADate(g.lastPlayed);
    const b = parseRADate(recentPlayed.get(String(g.GameID)));
    const best = (a && b) ? (b.getTime() > a.getTime() ? b : a) : (a || b);
    g.lastPlayed = best ? best.toISOString() : null;
  });

  // Merge in manually-added games not yet actually played; drop any that
  // now show up for real (the user has since earned progress on them).
  const realIds = new Set(libraryData.map(g => g.GameID));
  const manual = await loadManualGames();
  const stillManual = manual.filter(g => !realIds.has(g.GameID));
  // Older custom games may still carry another platform name; use RA's so they group together.
  const renamed = await normalizeCustomConsoleNames(stillManual);
  if(stillManual.length !== manual.length || renamed) await saveManualGames(stillManual);
  libraryData = [...libraryData, ...stillManual];

  // Also bring back anything promoteManualGameToReal() confirmed earlier
  // (via the faster per-game endpoint) that this bulk fetch still hasn't
  // caught up to, otherwise it'd vanish from both Backlog and Library
  // for however much longer RA takes to reflect it here. Once the bulk
  // fetch does agree, drop it from here, it's now included for real.
  const pendingReal = await loadPendingRealGames();
  const stillPending = pendingReal.filter(g => !realIds.has(g.GameID));
  if(stillPending.length !== pendingReal.length) await savePendingRealGames(stillPending);
  libraryData = [...libraryData, ...stillPending];
}

// Redraws everything that depends on the library. One view failing doesn't stop the others.
function renderLibraryViews(){
  const safe = (fn, wrapSel, what) => {
    try{ fn(); }
    catch(e){
      console.error("Couldn't draw " + (what || 'part of the page') + ':', e);
      if(wrapSel) $(wrapSel).innerHTML = `<div class="error-box">Couldn't display ${what}: ${e.message}</div>`;
    }
  };
  safe(renderSystemChips);
  // Only one of the Library, Backlog and Beaten lists can be on screen. That one is drawn now and the others when
  // their tab is opened (renderStaleView), as drawing all three on every change made start-up and updates heavier.
  const lists = [
    ['backlog', renderBacklog, '#backlog-table-wrap', 'your backlog'],
    ['library', renderLibrary, '#lib-table-wrap', 'your library'],
    ['year', renderByYear, '#year-wrap', 'beaten by year'],
  ];
  lists.forEach(([tab, fn, wrapSel, what]) => {
    if(tab === activeTab){
      staleViews.delete(tab);
      safe(fn, wrapSel, what);
    }else{
      staleViews.add(tab);
    }
  });
  warmStaleViews(); // the hidden lists are drawn while the app is idle
  // Redraw Last Played now that the library is known, so award labels and hidden subsets apply right away.
  safe(() => { if(recentGamesData.length || libraryData.some(g => g.customConsole && g.lastPlayed)) renderRecentGames(recentGamesData); });
  safe(() => { if(typeof clubs !== 'undefined') clubs.render(); }); // the progress on the Game of the Month cards
  // games whose cover only the Android app can open get one from here, once the games are on screen
  clearTimeout(renderLibraryViews.artTimer);
  renderLibraryViews.artTimer = setTimeout(() => { findCoversHere().catch(() => {}); }, 3000);
}

async function loadAll(opts){
  const forcePlaytimeRefresh = !!(opts && opts.forceRecentPlaytime);
  loadedFor = creds ? creds.username.toLowerCase() : loadedFor;
  await enqueueTask(async () => {
    await migrateUserKeyCase();
  // Show the last saved copy right away while the fresh data loads. An explicit
  // refresh skips this since the screens are already filled in.
  await loadPreRaInfo();
  await loadNoSetMarks();
  const cached = forcePlaytimeRefresh ? null : await loadDashCache();
  const dash = cached ? { ...cached } : {};
  const fromCache = {};
  let gotFresh = false;

  if(cached){
    try{
      if(cached.profile){ renderProfile(cached.profile); fromCache.profile = true; }
      if(cached.points){ userPoints = cached.points; }
      if(cached.recent){ recentGamesData = cached.recent; renderRecentGames(recentGamesData); fromCache.recent = true; }
      if(cached.unlocks){ renderUnlocks(cached.unlocks); fromCache.unlocks = true; }
      achTracker.show();
      if(cached.progress){
        await buildLibraryFromProgress(cached.progress);
        renderLibraryViews();
        fromCache.library = true;
      }
      if(lastProfile) renderProfile(lastProfile);
    }catch(e){
      console.error('Showing the saved dashboard failed:', e);
    }
  }

  if(!fromCache.recent) $('#recent-games').innerHTML = '<div class="loading">Loading</div>';
  if(!fromCache.unlocks) $('#recent-unlocks').innerHTML = '<div class="loading">Loading</div>';
  if(!fromCache.library){
    $('#backlog-table-wrap').innerHTML = '<div class="loading">Loading</div>';
    $('#lib-table-wrap').innerHTML = '<div class="loading">Loading</div>';
  }

  try{
    // a refusal is asked about twice, so one odd answer doesn't hide your games
    const profile = await raFetch('API_GetUserProfile.php', {}).catch(async e => {
      if(!e.loginRefused) throw e;
      if(!raLoginRefused) await new Promise(r => setTimeout(r, 1000));
      return raFetch('API_GetUserProfile.php', {});
    });
    setRaLoginRefused(false);
    dash.profile = profile; gotFresh = true;
    renderProfile(profile);
  }catch(e){
    if(e.loginRefused){ setRaLoginRefused(true); return; } // everything else would only be refused too
    if(fromCache.profile) console.error('Profile refresh failed:', e);
    else $('#profile-hero').innerHTML = `<div class="error-box">Could not load profile: ${e.message}</div>`;
  }

  try{
    const points = await raFetch('API_GetUserPoints.php', {});
    userPoints = points; // { Points (hardcore-only), SoftcorePoints }
    dash.points = points; gotFresh = true;
    if(lastProfile) renderProfile(lastProfile); // refresh now that real points are in
  }catch(e){
    console.error('Failed to load user points:', e);
  }

  try{
    const recent = await raFetch('API_GetUserRecentlyPlayedGames.php', { c: 12 });
    recentGamesData = recent || [];
    dash.recent = recentGamesData; gotFresh = true;
    renderRecentGames(recentGamesData);
  }catch(e){
    if(fromCache.recent) console.error('Recent games refresh failed:', e);
    else $('#recent-games').innerHTML = `<div class="error-box">Could not load recently played games: ${e.message}</div>`;
  }

  try{
    const unlocksAskedAt = Date.now();
    const unlocks = await raFetch('API_GetUserRecentAchievements.php', { m: 4320 });
    window.unlocksCheckedAt = unlocksAskedAt; // the live check only asks for unlocks since this
    dash.unlocks = unlocks; gotFresh = true;
    renderUnlocks(unlocks);
  }catch(e){
    if(fromCache.unlocks) console.error('Recent unlocks refresh failed:', e);
    else $('#recent-unlocks').innerHTML = `<div class="error-box">Could not load recent unlocks: ${e.message}</div>`;
  }

  achTracker.refresh(); // in the background, it is not waited for

  try{
    const results = await raCompletionProgress();
    dash.progress = results; gotFresh = true;
    await buildLibraryFromProgress(results);

    if(lastProfile) renderProfile(lastProfile);
  }catch(e){
    console.error('Failed to load live library data:', e);
    if(!fromCache.library){
      // Still show whatever's manually tracked, a proxy hiccup shouldn't
      // make the wishlist disappear for this session. (The views are drawn
      // right after this block regardless, so no need to touch the DOM here.)
      try{
        libraryData = await loadManualGames();
      }catch(e2){
        libraryData = [];
      }
      if(libraryData.length === 0){
        $('#lib-table-wrap').innerHTML = `<div class="error-box">Could not load your library: ${e.message}</div>`;
        $('#backlog-table-wrap').innerHTML = `<div class="error-box">Could not load your backlog: ${e.message}</div>`;
        $('#year-wrap').innerHTML = `<div class="error-box">Could not load completions: ${e.message}</div>`;
        return;
      }
      if(lastProfile) renderProfile(lastProfile);
    }
  }

  renderLibraryViews();
  if(gotFresh) await saveDashCache(dash);
  }); // end of queued task, everything above this point is fully serialized

  if(raLoginRefused) return;

  // On an explicit refresh, refetch playtime for anything played in the last 24h and skip
  // the 12h cache, so a session that started right after the last write does not sit
  // stale. Only touches the recent list (12 games or fewer).
  let forceIds;
  if(forcePlaytimeRefresh){
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    forceIds = new Set(
      recentGamesData
        .filter(g => { const d = parseRADate(g.LastPlayed); return d && d.getTime() >= cutoff; })
        .map(g => g.GameID)
    );
  }

  // Fetch playtime in order of recency: the "recently played" list first
  // (it's already recency-sorted by RA), then everything else in the
  // library sorted by its own last-played date, so the games you're
  // actually looking at fill in first instead of racing through the
  // library in whatever order the API happened to return it.
  const recentIds = new Set(recentGamesData.map(g => g.GameID));
  const remainingByRecency = libraryData
    .filter(g => !recentIds.has(g.GameID))
    .slice()
    .sort((a, b) => {
      const ta = a.lastPlayed ? (parseRADate(a.lastPlayed) || 0).getTime?.() || 0 : 0;
      const tb = b.lastPlayed ? (parseRADate(b.lastPlayed) || 0).getTime?.() || 0 : 0;
      return tb - ta; // most recently played first, never-played last
    });

  // The games on Last Played load first and on their own, so it is usable straight away. The rest of the library
  // follows a few seconds later in the background, and its list is redrawn at most every few seconds.
  loadEstimatedHoursFor(recentGamesData, () => {
    renderRecentGames(recentGamesData);
  }, forceIds).then(() => {
    renderRecentGames(recentGamesData);
    setTimeout(() => {
      let lastDraw = 0;
      const redraw = (last) => {
        // off screen it is only marked, and drawn while the app is idle once all the playtimes are in
        if(activeTab !== 'library'){ staleViews.add('library'); if(last) warmStaleViews(); return; }
        staleViews.delete('library');
        try{ renderLibrary(); }catch(e){ console.error('renderLibrary failed:', e); }
      };
      loadEstimatedHoursFor(remainingByRecency, () => {
        if(Date.now() - lastDraw < 4000) return;
        lastDraw = Date.now();
        redraw(false);
      }).then(() => redraw(true));
    }, 3000);
  });
}

let loadedFor = ''; // whose games have been loaded since the app was opened
// Without an account the tabs are still there, with a note under them on how to connect one (see .no-ra in the
// stylesheet). Nothing shows until the saved login has been looked for, so the note doesn't flash by at every start.
// A login RetroAchievements refuses is treated the same way, with the reason in the note.
let raLoginLookedFor = false;
let raLoginRefused = false;
function setRaLoginRefused(refused){
  if(raLoginRefused === refused) return;
  raLoginRefused = refused;
  updateRaConnectionView();
}
function updateRaConnectionView(){
  const hasRa = !!creds && !raLoginRefused;
  $('#ra-note-sub').textContent = creds && raLoginRefused
    ? "RetroAchievements didn't accept the username or Web API key you entered."
    : 'Your games, progress and unlocks will show up here.';
  const el = $('#ra-content');
  el.classList.toggle('no-ra', !hasRa);
  el.style.display = hasRa || raLoginLookedFor ? 'block' : 'none';
  if(typeof renderMenuRa === 'function') renderMenuRa();
}
$('#btn-ra-note').addEventListener('click', openRaConnectModal);
function showDashboard(){
  $('#dashboard').style.display = 'block';
  $('#menu-wrap').style.display = 'block';
  updateRaConnectionView();
}

async function connectToRa(username, apiKey){
  const before = creds;
  creds = { username, apiKey };
  try{
    const profile = await raFetch('API_GetUserProfile.php', {});
    if(!profile || !profile.User){ throw new Error('Unexpected response. Check your username and key.'); }
    await saveCreds(username, apiKey);
    // someone else's games are still in memory: start again with the new login
    if(loadedFor && loadedFor !== username.toLowerCase()){ location.reload(); return true; }
    raLoginRefused = false;
    showDashboard();
    loadAll();
    return true;
  }catch(e){
    creds = before; // a login that doesn't work leaves the one you had
    throw e;
  }
}

function openRaConnectModal(){
  $('#connect-error').innerHTML = '';
  $('#in-key').value = '';
  if(creds) $('#in-user').value = creds.username;
  $('#ra-connect-backdrop').classList.add('open');
}
function closeRaConnectModal(){
  $('#ra-connect-backdrop').classList.remove('open');
}
$('#ra-connect-close-btn').addEventListener('click', closeRaConnectModal);
$('#ra-connect-backdrop').addEventListener('click', (e) => {
  if(e.target.id === 'ra-connect-backdrop') closeRaConnectModal();
});

// The paste button beside the key. Some browsers ask first, and one that can't read the clipboard has no button.
if(!navigator.clipboard || !navigator.clipboard.readText) $('#btn-key-paste').style.display = 'none';
$('#btn-key-paste').addEventListener('click', async () => {
  $('#connect-error').innerHTML = '';
  let text = '';
  try{ text = (await navigator.clipboard.readText()).replace(/\s+/g, ''); }
  catch(e){ showError("Your browser didn't allow pasting here. Hold the box and choose Paste instead."); return; }
  if(text) $('#in-key').value = text;
  else showError('Nothing to paste. Copy your Web API key first.');
});

$('#btn-connect').addEventListener('click', async () => {
  const username = $('#in-user').value.trim();
  const apiKey = $('#in-key').value.replace(/\s+/g, '');
  $('#connect-error').innerHTML = '';
  if(!username || !apiKey){ showError('Enter both a username and an API key.'); return; }

  const btn = $('#btn-connect');
  btn.disabled = true; btn.textContent = 'Connecting…';
  try{
    await connectToRa(username, apiKey);
    closeRaConnectModal();
  }catch(e){
    showError(e.loginRefused ? e.message : `Couldn't connect: ${e.message}`);
  }finally{
    btn.disabled = false; btn.textContent = 'Connect';
  }
});

$('#btn-disconnect').addEventListener('click', async () => {
  creds = null;
  raLoginRefused = false;
  await clearCreds();
  updateRaConnectionView(); // the tabs stay, with the note on how to connect under them
});
// Menu, RetroAchievements: casual or hardcore progress
document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => {
  if(statsMode === b.dataset.mode) return;
  statsMode = b.dataset.mode;
  applyStatsModeLabel();
  saveStatsMode(statsMode);
  if(lastProfile) renderProfile(lastProfile);
  renderRecentGames(recentGamesData);
  achTracker.render();
  renderLibraryViews();
  if(openAchievementsGameId != null){
    const achWrap = document.getElementById('modal-achievements');
    renderAchWrapContent(achWrap, openAchievementsGameId);
  }
  if(openBeatenAchievementsGameId != null){
    const list = achievementsListCache[openBeatenAchievementsGameId];
    const beatenAchWrap = document.getElementById('modal-beaten-achievements');
    if(beatenAchWrap && list) beatenAchWrap.innerHTML = renderBeatenAchievementsList(list, statsMode === 'hardcore');
  }
  refreshOpenSubsetPanels();
}));
// Searching redraws the list a moment after the last key, not once for every letter typed.
function afterTyping(fn){
  let timer = 0;
  return () => { clearTimeout(timer); timer = setTimeout(fn, 120); };
}
$('#lib-search').addEventListener('input', afterTyping(renderLibrary));

// Game Library: Hide Beaten / Show Beaten. Remembered between visits.
function syncHideDoneButton(){
  const btn = $('#btn-hide-done');
  btn.textContent = libraryHideDone ? 'Show Beaten' : 'Hide Beaten';
  btn.classList.toggle('active', libraryHideDone);
  btn.setAttribute('aria-pressed', String(libraryHideDone));
}
$('#btn-hide-done').addEventListener('click', async () => {
  libraryHideDone = !libraryHideDone;
  syncHideDoneButton();
  renderSystemChips();
  // hiding can leave the picked system with no games; fall back to All rather than an empty list
  if(systemFilter !== 'All' && !$('#system-chips .chip.active')){ systemFilter = 'All'; renderSystemChips(); }
  renderLibrary();
  try{ await window.storage.set('library-hide-done', libraryHideDone ? '1' : '0', false); }catch(e){ /* non-fatal */ }
});
(async () => {
  try{
    const saved = await window.storage.get('library-hide-done', false);
    if(saved && saved.value === '1'){
      libraryHideDone = true;
      syncHideDoneButton();
      if(libraryData && libraryData.length){ renderSystemChips(); renderLibrary(); } // data may have rendered first
    }
  }catch(e){ /* nothing saved yet */ }
})();
$('#backlog-search').addEventListener('input', afterTyping(renderBacklog));
