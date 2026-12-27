// Loading scripts only when they are needed, so the app starts with less to read. They are still kept for offline use
// with the rest of the app (sw.js).

const lazyScripts = {};
// Adds a script once and resolves when it has run. A failed load can be tried again later.
function loadScriptOnce(src){
  if(!lazyScripts[src]){
    lazyScripts[src] = new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = src;
      tag.onload = () => resolve();
      tag.onerror = () => { delete lazyScripts[src]; tag.remove(); reject(new Error('Could not load ' + src)); };
      document.body.appendChild(tag);
    });
  }
  return lazyScripts[src];
}

// Guides and manuals are only used inside a game profile (and in Data, for the saved ones). They are read a few seconds
// after start, once the first screen is up, instead of before it. A profile opened before then waits for them, and only
// those sections fill in a little later.
let profileExtrasReady = false;
let profileExtrasPromise = null;
function loadProfileExtras(){
  if(!profileExtrasPromise){
    profileExtrasPromise = Promise.all([
      loadScriptOnce('js/guides.js').then(() => loadScriptOnce('js/ra-guides.js')),
      loadScriptOnce('js/manuals.js'),
    ]).then(() => { profileExtrasReady = true; }, (e) => { profileExtrasPromise = null; throw e; });
  }
  return profileExtrasPromise;
}
// Runs fn now when they are loaded, or once they are, as long as the profile still shows the same game.
function afterProfileExtras(card, gameId, fn){
  if(profileExtrasReady){ fn(); return; }
  loadProfileExtras().then(() => {
    if(!card || card.dataset.gameId === String(gameId)) fn();
  }).catch(e => console.error('Could not load the profile extras:', e));
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => { loadProfileExtras().catch(() => {}); }, 3000);
});
