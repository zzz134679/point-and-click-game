// shots.js — the ?shot= presets used for screenshots. Each one puts the game
// into a real, reachable state through the same setters the player drives:
//   ?shot=start    — a fresh night, lamp unlit, nothing taken.
//   ?shot=logbook  — the logbook open, its entry and a dialogue line visible.
//   ?shot=lighting — key and matches in the inventory, lamp just lit, beam out.
//   ?shot=win      — lamp lit, beam sweeping, ship coming in, win banner up.
// No ?shot= means a fresh start.

function readShotParam() {
  const params = new URLSearchParams(window.location.search);
  return params.get('shot') || 'start';
}

function applyShotPreset(name) {
  // Freeze the ambient animations so a screenshot catches the final state.
  document.getElementById('stage').classList.add('shot-static');
  if (name === 'logbook') {
    openLogbookOverlay();
    showDialogue('Keeper Eli', 'Fog thick as wool. Lamp out, oil in the locker, key by the shutter. Matches on the table.');
    return;
  }
  if (name === 'lighting') {
    addToInventory('key');
    addToInventory('matches');
    markHotspotTaken('key');
    markHotspotTaken('matches');
    gameState.keyTaken = true;
    gameState.matchesTaken = true;
    gameState.logbookRead = true;
    gameState.radioCalled = true;
    gameState.lampFilled = true;
    lightTheLamp();
    sayKeeper('There she burns! Hold on, sailor — the light is coming back.');
    return;
  }
  if (name === 'win') {
    addToInventory('key');
    addToInventory('matches');
    markHotspotTaken('key');
    markHotspotTaken('matches');
    gameState.keyTaken = true;
    gameState.matchesTaken = true;
    gameState.logbookRead = true;
    gameState.radioCalled = true;
    gameState.lampFilled = true;
    lightTheLamp();
    showWinBanner();
    return;
  }
  // 'start' and anything else: a fresh night.
  sayKeeper("Fog's thick tonight, and the lamp's gone dark. Something out there needs the light.");
}
