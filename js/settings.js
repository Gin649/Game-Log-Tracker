// Settings modals: Data export/import, About.

// Settings modals & data export/import
// Data export/import
function openDataModal(){
  $('#data-backdrop').classList.add('open');
  $('#data-status').innerHTML = '';
}
function closeDataModal(){
  $('#data-backdrop').classList.remove('open');
}

// About
// Bump this every release, together with CACHE_NAME in sw.js.
const APP_VERSION = '2.1.4.7';
function openAboutModal(){
  $('#about-version').textContent = APP_VERSION;
  $('#about-backdrop').classList.add('open');
}
// After an update, the menu shows a small "What's new in vX" link (no pop-up). It opens the changelog at that
// version and goes away once tapped, or a week after the update if it's never tapped.
const CHANGELOG_URL = 'https://github.com/Gin649/Game-Log-Tracker/blob/main/CHANGELOG.md';
const WHATSNEW_DAYS = 7;
function setupWhatsNew(){
  const btn = $('#btn-whatsnew');
  const ver = APP_VERSION;
  if(!btn || !ver) return;
  let seen = null;
  try{ seen = JSON.parse(localStorage.getItem('glt-whatsnew') || 'null'); }catch(e){}
  if(!seen){
    // first visit ever: nothing is new to this person, so just remember the version
    try{ localStorage.setItem('glt-whatsnew', JSON.stringify({ ver, since: Date.now(), done: true })); }catch(e){}
    return;
  }
  if(seen.ver !== ver){
    seen = { ver, since: Date.now(), done: false };
    try{ localStorage.setItem('glt-whatsnew', JSON.stringify(seen)); }catch(e){}
  }
  if(seen.done || Date.now() - (seen.since || 0) > WHATSNEW_DAYS * 86400000) return;
  btn.textContent = "What's new in v" + ver + ' ↗';
  btn.style.display = '';
  btn.addEventListener('click', () => {
    seen.done = true;
    try{ localStorage.setItem('glt-whatsnew', JSON.stringify(seen)); }catch(e){}
    btn.style.display = 'none';
    // GitHub makes "## v2.1.4.7" into the anchor #v2147
    window.open(CHANGELOG_URL + '#v' + ver.replace(/[^0-9a-z]/gi, '').toLowerCase(), '_blank', 'noopener');
  });
}
setupWhatsNew();
function closeAboutModal(){
  $('#about-backdrop').classList.remove('open');
}

// Cached RA data is refetched on demand, so it would only make backup files bigger.
// (ra-snap: is not one of them: the playtime at the moment a game was beaten can't be fetched again.)
const REBUILDABLE_CACHE_PREFIXES = ['ra-hours:', 'ra-gameinfo:', 'ra-ach:', 'ra-dash:', 'boxcand:',
  'ra-gamelist:', 'ss3-info:', 'igdb-info2:', 'igdb-info3:', 'igdb-info4:', 'rating-igdb:', 'rating-igdb2:', 'guide-archive-index:',
  'rapatches-tree-cache-v3', 'social-cache:', 'backlog-points', 'ra-claims', 'clubs:'];
// A base ROM remembered for the ROM patcher is raw bytes, which a JSON file can't hold. It is left out of backups and
// picked again when needed.
const isRememberedRom = (rawKey) => /^(priv|shared):rom:/.test(rawKey);
// Guides you imported are big text files you still have (or can download again), so exports leave them out.
// Manuals are kept in their own store and were never in exports.
const isImportedGuide = (rawKey) => /^(priv|shared):guide:/.test(rawKey);
function isRebuildableCache(rawKey){
  return REBUILDABLE_CACHE_PREFIXES.some(p => rawKey.startsWith('priv:' + p) || rawKey.startsWith('shared:' + p));
}
// Any other saved lookup: these carry the time they were saved ("ts") and are fetched again when needed. This keeps
// exports small as new lookups are added, without each one having to be listed above.
function isSavedLookup(e){
  if(/^(priv|shared):ra-snap:/.test(String(e && e.key))) return false; // your playtime when you beat a game: can't be fetched again
  const v = e && e.value;
  if(typeof v !== 'string' || v.charAt(0) !== '{' || v.indexOf('"ts":') === -1) return false;
  try{ const o = JSON.parse(v); return !!o && typeof o.ts === 'number'; }catch(err){ return false; }
}

async function exportLocalData(){
  const all = await window.storage._getAllRaw(); // [{key, value}, ...]
  const entries = all.filter(e => !isRebuildableCache(String(e.key)) && !isRememberedRom(String(e.key))
    && !isImportedGuide(String(e.key)) && !isSavedLookup(e));
  const payload = {
    app: 'Game Log Tracker',
    exportedAt: new Date().toISOString(),
    version: 1,
    entries,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `game-log-tracker-backup-${playLogToday()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function importLocalData(file){
  const text = await file.text();
  let payload;
  try{ payload = JSON.parse(text); }
  catch(e){ throw new Error('That file isn\'t valid JSON.'); }
  if(!payload || !Array.isArray(payload.entries)){
    throw new Error('This doesn\'t look like a Game Log Tracker backup file.');
  }
  // older backups wrote remembered ROMs out in a form that can't be read back; never put those over a working one
  await window.storage._putAllRaw(payload.entries.filter(e => e && !isRememberedRom(String(e.key))));
}

$('#btn-social-open').addEventListener('click', openSocialModal);
$('#social-close-btn').addEventListener('click', closeSocialModal);
$('#social-backdrop').addEventListener('click', (e) => {
  if(e.target.id === 'social-backdrop') closeSocialModal();
});
$('#btn-about-open').addEventListener('click', openAboutModal);
$('#about-close-btn').addEventListener('click', closeAboutModal);
$('#about-backdrop').addEventListener('click', (e) => {
  if(e.target.id === 'about-backdrop') closeAboutModal();
});

$('#btn-data-settings-open').addEventListener('click', openDataModal);
$('#data-close-btn').addEventListener('click', closeDataModal);
$('#data-backdrop').addEventListener('click', (e) => {
  if(e.target.id === 'data-backdrop') closeDataModal();
});
$('#data-export-btn').addEventListener('click', async () => {
  const btn = $('#data-export-btn');
  const statusEl = $('#data-status');
  statusEl.innerHTML = '';
  btn.disabled = true; btn.textContent = 'Preparing download…';
  try{
    await exportLocalData();
    statusEl.innerHTML = '<p style="color:var(--teal);font-size:0.7812rem;margin-top:10px;">Backup downloaded.</p>';
  }catch(e){
    statusEl.innerHTML = `<div class="error-box">Export failed: ${e.message}</div>`;
  }finally{
    btn.disabled = false; btn.textContent = 'Download backup (.json)';
  }
});
$('#data-import-btn').addEventListener('click', () => {
  $('#data-import-file').click();
});
$('#data-import-file').addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  const statusEl = $('#data-status');
  statusEl.innerHTML = '<p style="color:var(--muted);font-size:0.7812rem;margin-top:10px;">Importing…</p>';
  try{
    await importLocalData(file);
    statusEl.innerHTML = '<p style="color:var(--teal);font-size:0.7812rem;margin-top:10px;">Import complete — reloading…</p>';
    setTimeout(() => window.location.reload(), 900);
  }catch(err){
    statusEl.innerHTML = `<div class="error-box">Import failed: ${err.message}</div>`;
  }finally{
    e.target.value = '';
  }
});
