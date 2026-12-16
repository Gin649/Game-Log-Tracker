// The menu: full screen, with its sections on the left and the chosen one on the right. On a narrow screen the
// sections are a list, and a section opens over it. Also the update item, text size, game view and theme.

const MENU_SECTIONS = ['display', 'ra', 'pad', 'data', 'social', 'about'];
const mainMenu = $('#main-menu');
const menuIsOpen = () => mainMenu.classList.contains('open');
const menuSection = () => mainMenu.dataset.sec;
const menuIsNarrow = () => window.innerWidth < 640; // the same width as in menu.css

// What a section does each time it is shown, such as loading its list.
const menuOnShow = {};
function onMenuSection(name, fn){ (menuOnShow[name] = menuOnShow[name] || []).push(fn); }

// What the section is showing: its own page, or a page inside it (a friend in Social). A new page starts at its top.
function setMenuView(view){
  if(view.split(':')[0] !== menuSection() || mainMenu.dataset.view === view) return;
  mainMenu.dataset.view = view;
  $('#mm-body').scrollTop = 0;
}

function showMenuSection(name){
  if(!MENU_SECTIONS.includes(name)) return;
  mainMenu.dataset.sec = name;
  setMenuView(name);
  mainMenu.querySelectorAll('.mm-tab[data-sec]').forEach(t => t.classList.toggle('on', t.dataset.sec === name));
  mainMenu.querySelectorAll('.mm-panel').forEach(p => p.classList.toggle('on', p.dataset.sec === name));
  $('#mm-title').textContent = $('#mm-tab-' + name + ' .mm-tab-name').textContent;
  (menuOnShow[name] || []).forEach(fn => { try{ fn(); }catch(e){} });
}

// Opening the menu adds a history entry, as a game's profile does, so the phone's Back button steps back through the
// menu instead of leaving the app. Closing it any other way takes the entry off again.
let menuHistoryPushed = false;
function openMenu(){
  if(menuIsOpen()) return;
  mainMenu.classList.remove('in'); // a narrow screen starts on the list of sections
  mainMenu.classList.add('open');
  document.documentElement.classList.add('menu-open');
  if(!menuHistoryPushed){ menuHistoryPushed = true; history.pushState({ gltMenu: true }, ''); }
  menuListValues();
  if(menuIsNarrow()) return;       // and only loads a section once it is picked
  showMenuSection(menuSection());  // the section you were on last time
}
function closeMenu(){
  mainMenu.classList.remove('open', 'in');
  document.documentElement.classList.remove('menu-open');
  if(menuHistoryPushed){ menuHistoryPushed = false; history.back(); }
}
window.addEventListener('popstate', () => {
  if(!menuHistoryPushed) return;
  menuHistoryPushed = false; // Back already removed the entry
  if(!menuIsOpen()) return;
  menuBack();
  if(menuIsOpen()){ menuHistoryPushed = true; history.pushState({ gltMenu: true }, ''); }
});
// One step back: from a friend's page to the list, from a section to the list of sections (narrow screens), or out.
function menuBack(){
  const back = $('#mm-panel-' + menuSection() + ' .soc-back');
  const inSection = !menuIsNarrow() || mainMenu.classList.contains('in');
  if(back && inSection && back.getClientRects().length){ back.click(); return; }
  if(menuIsNarrow() && mainMenu.classList.contains('in')){ mainMenu.classList.remove('in'); return; }
  closeMenu();
}

// The values shown beside the sections in the narrow list.
function menuListValues(){
  const theme = document.querySelector('.theme-btn.on');
  $('#mm-val-display').textContent = theme ? theme.textContent : '';
  $('#mm-val-ra').textContent = typeof creds !== 'undefined' && creds && !raLoginRefused ? (statsMode === 'hardcore' ? 'Hardcore' : 'Casual') : 'Not connected';
}

$('#btn-menu').addEventListener('click', () => menuIsOpen() ? closeMenu() : openMenu());
$('#mm-close').addEventListener('click', closeMenu);
$('#mm-close-list').addEventListener('click', closeMenu);
$('#mm-back').addEventListener('click', menuBack);
mainMenu.querySelectorAll('.mm-tab[data-sec]').forEach(t => t.addEventListener('click', () => {
  mainMenu.classList.add('in');
  showMenuSection(t.dataset.sec);
}));
// Turning a phone or resizing the window can go from the list to both sides at once: show the section then.
window.addEventListener('resize', () => {
  if(menuIsOpen() && !menuIsNarrow() && !mainMenu.querySelector('.mm-panel.on')) showMenuSection(menuSection());
});

// RetroAchievements: who is connected.
function renderMenuRa(){
  const state = $('#mm-ra-state');
  const on = typeof creds !== 'undefined' && !!creds;
  $('#mm-ra-name').textContent = on ? creds.username : 'Not connected';
  state.className = 'mm-note ' + (on && !raLoginRefused ? 'good' : 'warn');
  state.textContent = !on ? 'Your games, progress and unlocks come from your RetroAchievements account.'
    : raLoginRefused ? "RetroAchievements didn't accept this login" : 'Connected';
  $('#mm-ra-login').textContent = on ? 'Change login' : 'Connect';
  $('#btn-disconnect').style.display = on ? '' : 'none';
  menuListValues();
}
onMenuSection('ra', renderMenuRa);
$('#mm-ra-login').addEventListener('click', () => { closeMenu(); openRaConnectModal(); });

onMenuSection('data', showData);
onMenuSection('social', showSocial);
onMenuSection('about', showAbout);

// About: the credits are a page of their own, with a way back.
function showCredits(on){
  $('#mm-about-main').style.display = on ? 'none' : '';
  $('#mm-about-credits').style.display = on ? '' : 'none';
  setMenuView(on ? 'about:credits' : 'about');
}
onMenuSection('about', () => showCredits(false));
$('#mm-credits-open').addEventListener('click', () => showCredits(true));
$('#mm-credits-back').addEventListener('click', () => showCredits(false));

// The licences of the parts other people made. Their texts are in the app (licences/) and open under their line.
const LICENCES = [
  ['JoeyOS', 'MIT', 'mit-joeyos'], ['console-logos', 'MIT', 'mit-console-logos'], ['libarchive.js', 'MIT', 'mit-libarchivejs'],
  ['libarchive', 'BSD', 'bsd-libarchive'], ['Fonts', 'SIL Open Font License', '../fonts/OFL'],
];
$('#mm-licences').innerHTML = LICENCES.map(([name, lic, file], i) =>
  `<button class="mm-lic" id="mm-lic-${i}" type="button" aria-expanded="false"><b>${name}</b><span>${lic} \u25b8</span></button><pre class="mm-lic-text" id="mm-lic-text-${i}" style="display:none;"></pre>`).join('')
  + '<p class="mm-note" style="padding:4px 12px 8px;">Manuals are shown with PDF.js (Apache 2.0), loaded from cdnjs when you open one.</p>';
$('#mm-licences').addEventListener('click', async (e) => {
  const b = e.target.closest('.mm-lic');
  if(!b) return;
  const i = Number(b.id.slice(7)), box = $('#mm-lic-text-' + i), show = box.style.display === 'none';
  box.style.display = show ? '' : 'none';
  b.setAttribute('aria-expanded', String(show));
  b.querySelector('span').textContent = LICENCES[i][1] + (show ? ' \u25be' : ' \u25b8');
  if(show && !box.textContent){
    try{ box.textContent = await (await fetch('licences/' + LICENCES[i][2] + '.txt')).text(); }
    catch(err){ box.textContent = 'This licence could not be opened.'; }
  }
});

// App update indicator
// bootstrap.js registers the service worker and reports when a newer version has downloaded and is
// waiting (window.gltUpdateReady + the 'glt-update-ready' event). Show the gold dot on the menu
// button and an "Update available" item at the top of the menu; tapping it swaps in the new version and reloads.
function showUpdateAvailable(){
  $('#btn-menu').classList.add('has-update');
  $('#btn-update-app').style.display = '';
}
if(window.gltUpdateReady) showUpdateAvailable(); // it may have been announced before this script ran
window.addEventListener('glt-update-ready', showUpdateAvailable);
$('#btn-update-app').addEventListener('click', () => {
  const item = $('#btn-update-app');
  item.querySelector('.mm-tab-name').textContent = 'Updating…';
  item.disabled = true;
  if(window.gltApplyUpdate) window.gltApplyUpdate(); else location.reload();
});

// App-wide text size
// All font sizes are in rem, so changing the font-size on <html> scales them together.
// Box art and anything sized in px/%/aspect-ratio is unaffected.
const TEXTSIZE_MIN = 80, TEXTSIZE_MAX = 160, TEXTSIZE_STEP = 10, TEXTSIZE_DEFAULT = 100, TEXTSIZE_BASE_PX = 16;
const TEXTSIZE_KEY = 'app-text-size-pct';
const NINTENDO_TEXT_SCALE = 1.4;
let textSizePct = TEXTSIZE_DEFAULT;

function applyTextSize(){
  // Pixelify Sans (the Nintendo theme's font) draws its letters about 70% the size of the other themes' fonts,
  // so its text is made 1.4x larger to read the same. Keep in step with the Nintendo rule in style.css.
  const themeScale = document.documentElement.getAttribute('data-theme') === 'nintendo' ? NINTENDO_TEXT_SCALE : 1;
  document.documentElement.style.fontSize = (TEXTSIZE_BASE_PX * textSizePct / 100 * themeScale) + 'px';
  $('#textsize-label').textContent = textSizePct + '%';
  $('#textsize-dec').disabled = textSizePct <= TEXTSIZE_MIN;
  $('#textsize-inc').disabled = textSizePct >= TEXTSIZE_MAX;
}
async function saveTextSize(){
  try{ await window.storage.set(TEXTSIZE_KEY, String(textSizePct), false); }catch(e){ /* non-fatal */ }
}
async function initTextSize(){
  try{
    const saved = await window.storage.get(TEXTSIZE_KEY, false);
    const n = saved ? parseInt(saved.value, 10) : NaN;
    if(!isNaN(n) && n >= TEXTSIZE_MIN && n <= TEXTSIZE_MAX) textSizePct = n;
  }catch(e){ /* non-fatal, falls back to 100% */ }
  applyTextSize();
}
initTextSize();

$('#textsize-dec').addEventListener('click', (e) => {
  e.stopPropagation();
  textSizePct = Math.max(TEXTSIZE_MIN, textSizePct - TEXTSIZE_STEP);
  applyTextSize(); saveTextSize();
});
$('#textsize-inc').addEventListener('click', (e) => {
  e.stopPropagation();
  textSizePct = Math.min(TEXTSIZE_MAX, textSizePct + TEXTSIZE_STEP);
  applyTextSize(); saveTextSize();
});
// Game Library View: Game Library and Backlog as a list (default) or as tiles, with 2 to 6 tiles per row. A pinch changes it too (pinch-tiles.js).
const GAMEVIEW_KEY = 'app-game-view', TILECOLS_KEY = 'app-tile-cols';
function applyGameViewButtons(){
  document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('on', b.dataset.view === gameView));
  document.querySelectorAll('.cols-btn').forEach(b => b.classList.toggle('on', Number(b.dataset.cols) === tileCols));
  // Tiles per row is greyed out unless Tiles is picked
  const off = gameView !== 'tile';
  $('#tile-cols-row').classList.toggle('off', off);
  document.querySelectorAll('.cols-btn').forEach(b => { b.disabled = off; });
}
function redrawGameViews(){
  try{ if(libraryData && libraryData.length){ renderLibrary(); renderBacklog(); } }catch(e){}
}
async function initGameView(){
  try{
    const v = await window.storage.get(GAMEVIEW_KEY, false);
    if(v && (v.value === 'tile' || v.value === 'list')) gameView = v.value;
    const c = await window.storage.get(TILECOLS_KEY, false);
    const n = c ? parseInt(c.value, 10) : NaN;
    if(n >= 1 && n <= 6) tileCols = n;
  }catch(e){}
  applyGameViewButtons();
  redrawGameViews();
}
initGameView();
document.querySelectorAll('.view-btn').forEach(b => b.addEventListener('click', (e) => {
  e.stopPropagation();
  gameView = b.dataset.view === 'tile' ? 'tile' : 'list';
  applyGameViewButtons(); redrawGameViews();
  try{ window.storage.set(GAMEVIEW_KEY, gameView, false); }catch(err){}
}));
document.querySelectorAll('.cols-btn').forEach(b => b.addEventListener('click', (e) => {
  e.stopPropagation();
  tileCols = Math.min(6, Math.max(2, Number(b.dataset.cols)));
  applyGameViewButtons(); redrawGameViews();
  try{ window.storage.set(TILECOLS_KEY, String(tileCols), false); }catch(err){}
}));

// Theme picker (Display). RETRO is the original look; the rest set CSS variables on <html>.
(function(){
  const buttons = document.querySelectorAll('.theme-btn');
  function mark(id){ buttons.forEach(b => b.classList.toggle('on', b.dataset.themeId === id)); }
  function apply(id){
    if(id === 'retro') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', id);
    try{ localStorage.setItem('glt-theme', id); }catch(e){}
    mark(id);
    applyTextSize();
  }
  let cur = 'retro';
  try{ cur = localStorage.getItem('glt-theme') || 'retro'; }catch(e){}
  cur = ({ nes: 'nintendo', psx: 'playstation', snes: 'retro' })[cur] || cur; // renamed or removed themes
  mark(cur);
  buttons.forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); apply(b.dataset.themeId); }));
})();
