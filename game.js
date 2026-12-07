// game.js — Night Watch Lighthouse: the state machine and the puzzle flow.
// Radio -> logbook -> brass key -> locker oil -> matches -> light the lamp.
// The keeper remembers what the player has done and answers accordingly.

const gameState = {
  radioCalled: false,
  logbookRead: false,
  keyTaken: false,
  matchesTaken: false,
  lockerOpen: false,
  oilTaken: false,
  lampFilled: false,
  lampLit: false,
  won: false,
};

const logbookOverlay = document.getElementById('logbookOverlay');
const lockerOverlay = document.getElementById('lockerOverlay');
const oilCanButton = document.getElementById('oilCan');
const lampGlow = document.getElementById('lampGlow');
const beam = document.getElementById('beam');
const ship = document.getElementById('ship');
const winBanner = document.getElementById('winBanner');
const restartButton = document.getElementById('restartButton');
const playAgainButton = document.getElementById('playAgainButton');

let winTimer = null;
let audioContext = null;

// A soft click blip, made with the Web Audio API — no sound files needed.
function playBlip() {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.06, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.12);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.13);
  } catch (error) {
    // Silence is fine: sound is garnish, never required.
  }
}

function openLogbookOverlay() {
  logbookOverlay.classList.remove('hidden');
}

function closeLogbookOverlay() {
  logbookOverlay.classList.add('hidden');
}

function openLockerOverlay() {
  lockerOverlay.classList.remove('hidden');
}

function closeLockerOverlay() {
  lockerOverlay.classList.add('hidden');
}

function lightTheLamp() {
  gameState.lampLit = true;
  lampGlow.classList.remove('hidden');
  beam.classList.remove('hidden');
  ship.classList.remove('hidden');
  document.getElementById('goalLine').textContent = 'The light is burning — the ship is coming home.';
  // The win banner appears once the beam has swept in; if a screenshot preset
  // already showed it, do not schedule a second showing.
  if (!gameState.won && !winTimer) {
    winTimer = setTimeout(showWinBanner, 2400);
  }
}

function showWinBanner() {
  gameState.won = true;
  winBanner.classList.remove('hidden');
  sayKeeper("There she burns! Come home safe, sailor — the light will see you in.");
}

function hideWinBanner() {
  gameState.won = false;
  winBanner.classList.add('hidden');
}

function handleRadioClick() {
  playBlip();
  if (!gameState.radioCalled) {
    gameState.radioCalled = true;
    showDialogue('Sailor (radio)', "Lighthouse, do you read? Your light's out — we've been circling in the fog for half an hour!");
    queueDialogue('Keeper Eli', "Hold your course, sailor. The lamp's gone dark, but I'll have her burning again. Stay put.");
  } else if (!gameState.lampLit) {
    sayKeeper("The sailor's waiting on us. Lamp first, talk later.");
  } else {
    sayKeeper("She's burning bright now — tell the sailor to follow the beam home.");
  }
}

function handleLogbookClick() {
  playBlip();
  openLogbookOverlay();
  if (!gameState.logbookRead) {
    gameState.logbookRead = true;
    showDialogue('Keeper Eli', 'Fog thick as wool. Lamp out, oil in the locker, key by the shutter. Matches on the table.');
  } else {
    sayKeeper("I've read it twice already. Oil, key, matches — in that order.");
  }
}

function handleKeyClick() {
  playBlip();
  if (gameState.keyTaken) return;
  gameState.keyTaken = true;
  addToInventory('key');
  markHotspotTaken('key');
  sayKeeper('The locker key. The spare oil is inside, if I remember right.');
}

function handleMatchesClick() {
  playBlip();
  if (gameState.matchesTaken) return;
  gameState.matchesTaken = true;
  addToInventory('matches');
  markHotspotTaken('matches');
  sayKeeper('Matches. Dry ones, thank the sea.');
}

function handleLockerClick() {
  playBlip();
  if (selectedItem === 'matches') {
    sayKeeper("Matches won't open a lock. The key hangs on the wall, by the shutter.");
    return;
  }
  if (!gameState.keyTaken) {
    sayKeeper("Locked tight. The key hangs on the wall, by the shutter.");
    return;
  }
  gameState.lockerOpen = true;
  openLockerOverlay();
}

function handleOilCanClick() {
  playBlip();
  if (gameState.oilTaken) return;
  gameState.oilTaken = true;
  closeLockerOverlay();
  sayKeeper('Lamp oil. Now the lamp — fill her, then strike a match.');
}

function handleLampClick() {
  playBlip();
  if (gameState.lampLit) {
    sayKeeper("She's burning bright. The ship will see her from miles off.");
    return;
  }
  if (selectedItem === 'key') {
    sayKeeper("The key won't light anything. The lamp needs oil, then a match.");
    return;
  }
  if (!gameState.lampFilled) {
    if (gameState.oilTaken) {
      gameState.lampFilled = true;
      sayKeeper("You pour the oil into the lamp. Now a match — strike one and let's bring her home.");
    } else if (!gameState.logbookRead) {
      sayKeeper("The lamp's dry as a bone. It needs oil — the logbook on the table might say where it is.");
    } else {
      sayKeeper("The lamp's dry as a bone. It needs oil — the locker holds some, and the key hangs by the shutter.");
    }
    return;
  }
  if (selectedItem === 'matches') {
    clearSelection();
    lightTheLamp();
    sayKeeper('There she burns! Hold on, sailor — the light is coming back.');
    return;
  }
  if (hasItem('matches')) {
    sayKeeper('Strike a match first — click the matches in your inventory, then click the lamp.');
  } else {
    sayKeeper('No flame to light her with. Matches on the table, by the logbook.');
  }
}

function handleKeeperClick() {
  playBlip();
  if (gameState.lampLit) {
    sayKeeper("There she burns! Come home safe, sailor.");
  } else if (!gameState.radioCalled) {
    sayKeeper("Fog's rolling in. That radio's been quiet — too quiet.");
  } else if (!gameState.lampFilled) {
    sayKeeper("Oil, then a match. The logbook has it written down, if my head's gone foggy.");
  } else {
    sayKeeper("The lamp's full. Strike a match and let's bring her home.");
  }
}

function onHotspot(name) {
  if (name === 'radio') handleRadioClick();
  else if (name === 'logbook') handleLogbookClick();
  else if (name === 'key') handleKeyClick();
  else if (name === 'matches') handleMatchesClick();
  else if (name === 'locker') handleLockerClick();
  else if (name === 'lamp') handleLampClick();
  else if (name === 'keeper') handleKeeperClick();
}

function resetGame() {
  if (winTimer) {
    clearTimeout(winTimer);
    winTimer = null;
  }
  Object.assign(gameState, {
    radioCalled: false,
    logbookRead: false,
    keyTaken: false,
    matchesTaken: false,
    lockerOpen: false,
    oilTaken: false,
    lampFilled: false,
    lampLit: false,
    won: false,
  });
  removeFromInventory('key');
  removeFromInventory('matches');
  unmarkHotspotTaken('key');
  unmarkHotspotTaken('matches');
  closeLogbookOverlay();
  closeLockerOverlay();
  hideWinBanner();
  lampGlow.classList.add('hidden');
  beam.classList.add('hidden');
  ship.classList.add('hidden');
  document.getElementById('goalLine').textContent = 'Goal: light the lamp and guide the ship home.';
  sayKeeper("Fog's thick tonight, and the lamp's gone dark. Something out there needs the light.");
}

logbookOverlay.addEventListener('click', closeLogbookOverlay);
lockerOverlay.addEventListener('click', (event) => {
  if (event.target === lockerOverlay) closeLockerOverlay();
});
// Keyboard support: Escape closes any open overlay.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLogbookOverlay();
    closeLockerOverlay();
  }
});
oilCanButton.addEventListener('click', (event) => {
  event.stopPropagation();
  handleOilCanClick();
});
restartButton.addEventListener('click', resetGame);
playAgainButton.addEventListener('click', resetGame);

bindHotspotClicks(onHotspot);
applyShotPreset(readShotParam());
