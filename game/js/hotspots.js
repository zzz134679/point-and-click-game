// hotspots.js — the clickable spots on the painting: lamp, logbook, radio,
// brass key, locker, matches and the keeper himself. Each hotspot is a button
// over the scene with a pulsing ring and a label, so it reads as usable.

const hotspotElements = {};
for (const button of document.querySelectorAll('.hotspot')) {
  hotspotElements[button.dataset.hotspot] = button;
}

const HOTSPOT_NAMES = ['locker', 'key', 'lamp', 'logbook', 'radio', 'matches', 'keeper'];

function bindHotspotClicks(handler) {
  for (const name of HOTSPOT_NAMES) {
    const element = hotspotElements[name];
    if (!element) continue;
    element.addEventListener('click', (event) => {
      event.stopPropagation();
      handler(name);
    });
  }
}

function markHotspotTaken(name) {
  const element = hotspotElements[name];
  if (element) element.classList.add('taken');
}

function unmarkHotspotTaken(name) {
  const element = hotspotElements[name];
  if (element) element.classList.remove('taken');
}

function hotspotIsTaken(name) {
  const element = hotspotElements[name];
  return element ? element.classList.contains('taken') : false;
}
