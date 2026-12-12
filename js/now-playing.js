// "Currently playing" at the top of Last Played, and the same line in that game's profile.
// The line under the game's name is RetroAchievements' rich presence: what the game reports about where you are
// ("World 3-2 | 4 lives | 12,400 points"), the same text your friends see on your RetroAchievements profile. It comes
// from your user summary. The emulator sends it every couple of minutes while you play, so when it's fresh you're
// playing right now, and the app keeps up with your unlocks (liveCheck in gestures.js) until it goes quiet.
const NP_ACTIVE_MS = 5 * 60 * 1000;   // rich presence newer than this means you're playing now
const NP_ASK_PLAYING = 60 * 1000;     // asked once a minute while you play
const NP_ASK_IDLE = 5 * 60 * 1000;    // and every 5 minutes otherwise, while the app is on screen
const NP_LIVE_MS = 15 * 1000;         // new unlocks are looked for every 15 seconds while you play

const nowPlaying = (function(){
  let summary = null;   // { id, title, console, rp, at }
  let askedAt = 0;
  let asking = null;

  async function refresh(force){
    if(typeof creds === 'undefined' || !creds || !creds.username) return summary;
    const wait = playing() ? NP_ASK_PLAYING : NP_ASK_IDLE;
    if(!force && Date.now() - askedAt < wait) return summary;
    if(asking) return asking;
    asking = (async () => {
      try{
        const s = await raFetch('API_GetUserSummary.php', { u: creds.username, g: 0, a: 0 }, { background: true });
        askedAt = Date.now();
        if(s && s.LastGameID){
          const at = s.RichPresenceMsgDate ? parseRADate(s.RichPresenceMsgDate) : null;
          summary = {
            id: Number(s.LastGameID),
            title: (s.LastGame && s.LastGame.Title) || '',
            console: (s.LastGame && s.LastGame.ConsoleName) || '',
            rp: String(s.RichPresenceMsg || '').trim(),
            at: at ? at.getTime() : 0,
          };
        }
      }catch(e){}
      return summary;
    })().finally(() => { asking = null; });
    return asking;
  }

  // Playing now: RetroAchievements heard from the emulator in the last few minutes.
  function playing(){
    return !!(summary && summary.at && Date.now() - summary.at < NP_ACTIVE_MS);
  }

  // The game to show: the one RetroAchievements saw you play last, otherwise the top of Recently played.
  function current(){
    let id = summary ? String(summary.id) : '';
    if(!id && typeof recentGamesData !== 'undefined' && recentGamesData.length) id = String(recentGamesData[0].GameID);
    // a game taken off Recently played (views.js) isn't shown here either: the newest one still on the list is
    if(id && Array.isArray(recentShownIds) && !recentShownIds.includes(id) && recentHiddenMap()[id]) id = recentShownIds[0] || '';
    if(!id) return null;
    const local = libraryData.find(g => String(g.GameID) === id) || recentGamesData.find(g => String(g.GameID) === id);
    const fromRa = summary && String(summary.id) === id;
    return {
      id, running: fromRa && playing(),
      title: (local && local.Title) || (fromRa ? summary.title : ''),
      console: (local && local.ConsoleName) || (fromRa ? summary.console : ''),
      icon: local && local.ImageIcon ? imgUrl(local.ImageIcon) : '',
      rp: fromRa ? summary.rp : '',
    };
  }

  function render(){
    const el = document.getElementById('now-playing');
    if(!el) return;
    const g = current();
    if(!g || !g.title){ el.style.display = 'none'; el.npHtml = ''; return; }
    const html = `
      <div class="np-art">${g.icon ? `<img src="${esc(g.icon)}" alt="">` : ''}</div>
      <div class="np-info" role="button" data-game-id="${esc(g.id)}">
        <p class="np-label">${g.running ? 'Currently playing' : 'Last played'}</p>
        <p class="np-title">${esc(g.title)}</p>
        <p class="np-sub">${esc(g.rp || g.console)}</p>
      </div>`;
    el.style.display = '';
    if(el.npHtml === html) return;
    // keep the controller's highlight on the card through the redraw
    const pad = window.GLTPad;
    const had = pad && typeof pad.focused === 'function' ? pad.focused() : null;
    const keep = had && el.contains(had);
    el.npHtml = html;
    el.innerHTML = html;
    if(keep){ const again = el.querySelector('.np-info'); if(again) pad.focus(again); }
    el.querySelector('.np-info').addEventListener('click', () => openGameModal(/^\d+$/.test(g.id) ? Number(g.id) : g.id));
  }

  // In the profile of the game you're playing: "Currently playing" and its rich presence, under the top of the profile.
  function renderProfile(){
    const card = document.getElementById('modal-card');
    if(!card || !card.isConnected) return;
    const old = card.querySelector('#modal-now-rp');
    const g = current();
    const show = g && g.running && String(card.dataset.gameId) === g.id;
    if(!show){ if(old) old.remove(); return; }
    const text = g.rp ? 'Currently playing: ' + g.rp : 'Currently playing';
    if(old){ if(old.textContent !== text) old.textContent = text; return; }
    const top = card.querySelector('.gp-hero');
    if(!top) return;
    const line = document.createElement('div');
    line.id = 'modal-now-rp';
    line.className = 'np-profile-line';
    line.textContent = text;
    top.insertAdjacentElement('afterend', line);
  }

  async function tick(force){
    await refresh(force);
    render();
    renderProfile();
  }

  return { tick, render, renderProfile, playing };
})();

// Asked when the app opens and whenever it comes back on screen. While you're playing, new unlocks are looked for
// every 15 seconds; nothing runs while the app is hidden.
setTimeout(() => nowPlaying.tick(true), 2500);
document.addEventListener('visibilitychange', () => { if(!document.hidden) nowPlaying.tick(true); });
setInterval(() => {
  if(document.hidden || typeof creds === 'undefined' || !creds) return;
  if(nowPlaying.playing() && typeof window.liveCheck === 'function') window.liveCheck();
  nowPlaying.tick(false); // asks RetroAchievements only when it's due
}, NP_LIVE_MS);
