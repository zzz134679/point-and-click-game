// inventory.js — the two-object inventory strip: brass key and matches.
// Click an item to select it, then click a hotspot to use it there.

const inventorySlots = {
  key: document.getElementById('slot-key'),
  matches: document.getElementById('slot-matches'),
};

const inventoryItems = { key: false, matches: false };
let selectedItem = null;

function renderInventory() {
  for (const name of Object.keys(inventorySlots)) {
    const slot = inventorySlots[name];
    const held = inventoryItems[name];
    slot.classList.toggle('empty', !held);
    slot.classList.toggle('filled', held);
    slot.classList.toggle('selected', selectedItem === name);
    slot.disabled = !held;
  }
}

function addToInventory(name) {
  inventoryItems[name] = true;
  renderInventory();
}

function hasItem(name) {
  return inventoryItems[name] === true;
}

function removeFromInventory(name) {
  inventoryItems[name] = false;
  if (selectedItem === name) selectedItem = null;
  renderInventory();
}

function selectInventoryItem(name) {
  if (!hasItem(name)) return;
  selectedItem = selectedItem === name ? null : name;
  renderInventory();
}

function clearSelection() {
  selectedItem = null;
  renderInventory();
}

for (const name of Object.keys(inventorySlots)) {
  inventorySlots[name].addEventListener('click', () => selectInventoryItem(name));
}

renderInventory();
