// Tells Android users about the Android app (Game Log Tracker for Android).
// The pop-up shows once, on Android browsers only. Whatever the user picks is remembered.
// The About link shows everywhere except inside the Android app itself.
//
// The Android app bundles these same files, so it has to be spotted and skipped:
// it adds "GLTThor" to its user agent and exposes window.ThorBridge. A plain Android
// WebView also has "; wv)" in its user agent.
(function(){
  const ua = navigator.userAgent || '';
  const inAndroidApp = !!window.ThorBridge || /GLTThor/i.test(ua) || /; wv\)/.test(ua);

  const aboutLink = document.getElementById('about-android-link');
  if(inAndroidApp){
    if(aboutLink) aboutLink.remove();
    return;
  }

  const isAndroid = (navigator.userAgentData && navigator.userAgentData.platform === 'Android')
    || /Android/i.test(ua);
  if(!isAndroid) return;

  setupMoveToApk();

  const backdrop = document.getElementById('android-promo-backdrop');
  if(!backdrop) return;
  const KEY = 'android-app-promo-seen';

  async function alreadySeen(){
    try{
      const r = await window.storage.get(KEY, false);
      return !!(r && r.value);
    }catch(e){ return false; } // nothing stored yet
  }
  function remember(){
    try{ window.storage.set(KEY, 'true', false); }catch(e){}
  }
  function close(){
    backdrop.classList.remove('open');
    remember();
  }

  document.getElementById('android-promo-close').addEventListener('click', close);
  document.getElementById('android-promo-later').addEventListener('click', close);
  // The link opens the releases page in a new tab; this just closes the pop-up behind it.
  document.getElementById('android-promo-get').addEventListener('click', close);
  backdrop.addEventListener('click', (e) => { if(e.target === backdrop) close(); });

  alreadySeen().then(seen => {
    if(seen) return;
    // A short wait so it doesn't land on top of the first paint of the dashboard.
    setTimeout(() => backdrop.classList.add('open'), 1200);
  });
})();


// "Move to the Android app" in About, for Android browsers only. One tap:
//   1. saves GameLogTracker-move.json to Downloads: the same as Download backup, without the RetroAchievements
//      Web API key or any other key (the username stays, so the app can show who it was)
//   2. starts the download of the latest APK
// After installing and setting up the app, its Last Played finds the file and offers to bring it over.
const MOVE_APK_RELEASES = 'https://github.com/Gin649/Game-Log-Tracker-DS-Launcher/releases/latest';
const MOVE_APK_API = 'https://api.github.com/repos/Gin649/Game-Log-Tracker-DS-Launcher/releases/latest';

// Keys never leave this browser in the move file.
function moveEntryWithoutKeys(e){
  const key = String(e && e.key || '');
  if(/:ra-credentials$/.test(key)){
    try{
      const o = JSON.parse(e.value);
      return o && o.username ? { key, value: JSON.stringify({ username: o.username }) } : null;
    }catch(err){ return null; }
  }
  if(/api-?key|apikey|steam|sgdb|steamgrid|credentials|password|token|secret/i.test(key)) return null;
  return e;
}

async function buildMoveFile(){
  const all = await window.storage._getAllRaw();
  const entries = all
    .filter(e => !isRebuildableCache(String(e.key)) && !isRememberedRom(String(e.key)) && !isImportedGuide(String(e.key)) && !isSavedLookup(e))
    .map(moveEntryWithoutKeys)
    .filter(Boolean);
  return { app: 'Game Log Tracker', exportedAt: new Date().toISOString(), version: 1, moveToApk: true, fromWebApp: APP_VERSION, entries };
}

function downloadBlob(blob, name){
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// The newest release's .apk, straight from GitHub. If that can't be found, the releases page instead.
async function latestApkUrl(){
  try{
    const r = await fetch(MOVE_APK_API, { headers: { Accept: 'application/vnd.github+json' } });
    if(r.ok){
      const rel = await r.json();
      const apk = (rel.assets || []).find(a => /\.apk$/i.test(a.name || ''));
      if(apk && apk.browser_download_url) return { url: apk.browser_download_url, direct: true };
    }
  }catch(e){}
  return { url: MOVE_APK_RELEASES, direct: false };
}

function setupMoveToApk(){
  const btn = document.getElementById('about-move-apk');
  const status = document.getElementById('about-move-status');
  if(!btn || !status) return;
  btn.style.display = '';
  const say = (html) => { status.style.display = ''; status.innerHTML = html; };
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    say('Saving your data…');
    try{
      const payload = await buildMoveFile();
      downloadBlob(new Blob([JSON.stringify(payload)], { type: 'application/json' }), 'GameLogTracker-move.json');
    }catch(e){
      say('Couldn\'t save your data: ' + (e && e.message ? e.message : e));
      btn.disabled = false;
      return;
    }
    say('Saved <b>GameLogTracker-move.json</b> to Downloads. Getting the app…');
    const apk = await latestApkUrl();
    // a moment apart, so the browser doesn't treat two downloads at once as one too many
    setTimeout(() => {
      if(apk.direct){
        const a = document.createElement('a');
        a.href = apk.url;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }else{
        window.open(apk.url, '_blank', 'noopener');
      }
      say('Saved <b>GameLogTracker-move.json</b> to Downloads and started the app download'
        + (apk.direct ? '' : ' page (download the .apk there)') + '.<br>'
        + '1. Open the downloaded .apk and install it (allow installs from your browser if Android asks).<br>'
        + '2. Open Game Log Tracker and finish the setup. Enter your RetroAchievements Web API key there, as keys aren\'t copied.<br>'
        + '3. On Last Played, tap <b>Bring it over</b>. Your library, backlog, play logs and settings come across.');
      btn.disabled = false;
    }, 900);
  });
}
