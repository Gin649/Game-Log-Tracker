// Pinch on the game tiles (tile view) or the covers on the Beaten tab to change how many fit in a row. The pinch
// can be anywhere on that tab, not only on the tiles. Spreading two fingers makes them bigger, so fewer fit, and
// pinching them together makes them smaller. The game tiles go from 1 to 6 in a row (Tiles per row in Display
// Options has 2 to 6; one game per row is pinch only), and the Beaten tab from 2 to 10. The choice is kept.
// Achievement tiles in a game profile go from 3 to 6 (achTilesStep in achievements.js).
(function(){
  const YEARCOLS_KEY = 'app-year-cols';
  const STEP_OUT = 1.22, STEP_IN = 0.82;    // how far the fingers move apart or together for one step
  let yearCols = 0; // 0 until you pinch: the covers keep their usual size and wrap
  let pinch = null;

  function applyYearCols(){
    const root = document.documentElement;
    root.classList.toggle('year-cols', yearCols > 0);
    root.classList.toggle('year-small', yearCols >= 7); // too small for the Mastered label, which becomes an outline
    if(yearCols) root.style.setProperty('--year-cols', yearCols);
  }
  (async function(){
    try{
      const y = await window.storage.get(YEARCOLS_KEY, false);
      const yn = y ? parseInt(y.value, 10) : NaN;
      if(yn >= 2 && yn <= 10){ yearCols = yn; applyYearCols(); }
    }catch(e){}
  })();

  // The grids on screen are changed where they are. Drawing them again would take the tiles out from under
  // your fingers and end the pinch.
  function setTileCols(n){
    n = Math.min(6, Math.max(1, n));
    if(n === tileCols) return false;
    tileCols = n;
    document.querySelectorAll('.tile-grid').forEach(g => {
      g.classList.remove('cols-1', 'cols-2', 'cols-3', 'cols-4', 'cols-5', 'cols-6');
      g.classList.add('cols-' + n);
      g.style.setProperty('--tile-cols', n);
    });
    guessOpenTileHeight();
    try{ applyGameViewButtons(); }catch(e){}
    return true;
  }
  // The first pinch starts from however many covers fit in a row at their usual size.
  function stepYear(bigger, grid){
    let from = yearCols;
    if(!from){
      const item = grid.querySelector('.year-item');
      const w = item ? item.getBoundingClientRect().width + 2 : 82;
      from = Math.min(10, Math.max(2, Math.floor((grid.clientWidth + 2) / w)));
    }
    const n = Math.min(10, Math.max(2, from + (bigger ? -1 : 1)));
    if(n === yearCols) return false;
    yearCols = n;
    applyYearCols();
    return true;
  }

  const spread = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const GRIDS = '.tile-grid, .year-icons';
  // The tiles a pinch is for: the ones under the finger, or else the ones on the tab you are on. So a pinch that
  // lands above the tiles (on the tabs, the console bar or the search box) still counts. The menu is left alone.
  function gridFor(el){
    if(!el || !el.closest || !el.closest('.wrap') || el.closest('#main-menu, .modal-backdrop')) return null;
    return el.closest(GRIDS) || document.querySelector('.tab-panel.active ' + GRIDS.split(', ').join(', .tab-panel.active '));
  }

  // Achievement tiles in a game profile: the pinch can be on the tiles or on their filter bar.
  function achGridFor(el){
    if(!el || !el.closest || !el.closest('#modal-card')) return null;
    const g = el.closest('.ach-tiles');
    if(g) return g;
    for(let p = el; p && p.id !== 'modal-card'; p = p.parentElement){
      const q = p.querySelector(':scope > .ach-tiles');
      if(q) return q;
    }
    return null;
  }

  function onMove(e){
    if(!pinch) return;
    if(e.touches.length !== 2){ end(); return; }
    if(e.cancelable) e.preventDefault(); // the page must not zoom or scroll under a pinch
    const ratio = spread(e.touches) / pinch.dist;
    if(ratio < STEP_OUT && ratio > STEP_IN) return;
    const bigger = ratio >= STEP_OUT;
    const changed = pinch.kind === 'ach' ? achTilesStep(bigger) : pinch.kind === 'year' ? stepYear(bigger, pinch.grid) : setTileCols(tileCols + (bigger ? -1 : 1));
    pinch.dist = spread(e.touches);
    if(changed) pinch.changed = true;
  }
  function end(){
    if(!pinch) return;
    const p = pinch;
    pinch = null;
    document.removeEventListener('touchmove', onMove);
    if(!p.changed) return;
    try{
      if(p.kind === 'ach') achTilesSave();
      else if(p.kind === 'year') window.storage.set(YEARCOLS_KEY, String(yearCols), false);
      else window.storage.set(TILECOLS_KEY, String(tileCols), false);
    }catch(e){}
  }

  document.addEventListener('touchstart', (e) => {
    if(e.touches.length !== 2){ end(); return; }
    const achGrid = typeof achTilesStep === 'function' && achGridFor(e.touches[0].target);
    if(achGrid && achGridFor(e.touches[1].target)){
      pinch = { dist: spread(e.touches) || 1, grid: achGrid, kind: 'ach', changed: false };
      document.addEventListener('touchmove', onMove, { passive: false });
      return;
    }
    const grid = gridFor(e.touches[0].target);
    if(!grid || !gridFor(e.touches[1].target)) return;
    pinch = { dist: spread(e.touches) || 1, grid, kind: grid.classList.contains('year-icons') ? 'year' : 'tiles', changed: false };
    document.addEventListener('touchmove', onMove, { passive: false });
  }, { passive: true });
  document.addEventListener('touchend', end, { passive: true });
  document.addEventListener('touchcancel', end, { passive: true });
})();
