// dialogue.js — the dialogue box: one speaker line at a time, click to continue.
// A queue of {speaker, text} lines; showDialogue replaces it, queueDialogue appends.

const dialogueBox = document.getElementById('dialogueBox');
const dialogueSpeaker = document.getElementById('dialogueSpeaker');
const dialogueText = document.getElementById('dialogueText');
const dialogueHint = document.getElementById('dialogueHint');

let dialogueQueue = [];
let dialogueCurrent = null;

function renderDialogueLine() {
  if (!dialogueCurrent) return;
  dialogueSpeaker.textContent = dialogueCurrent.speaker;
  dialogueText.textContent = dialogueCurrent.text;
  dialogueHint.textContent = dialogueQueue.length > 0 ? 'Click to continue ▸' : '';
}

function showDialogue(speaker, text) {
  dialogueQueue = [];
  dialogueCurrent = { speaker, text };
  renderDialogueLine();
}

function queueDialogue(speaker, text) {
  dialogueQueue.push({ speaker, text });
  if (!dialogueCurrent) advanceDialogue();
}

function advanceDialogue() {
  if (dialogueQueue.length > 0) {
    dialogueCurrent = dialogueQueue.shift();
    renderDialogueLine();
  } else {
    dialogueHint.textContent = '';
  }
}

function sayKeeper(text) {
  showDialogue('Keeper Eli', text);
}

function saySailor(text) {
  showDialogue('Sailor (radio)', text);
}

dialogueBox.addEventListener('click', advanceDialogue);
