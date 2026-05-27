const fs = require('fs');
const path = require('path');

const supportedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const photosDir = path.join(__dirname, '..', 'photos');
let photoIndex = [];
let watcher = null;

function normalizeId(index) {
  return String(index + 1).padStart(4, '0');
}

const memoryNotes = [
  'don’t remember this moment clearly',
  'this felt important but i don’t know why',
  'taken during a quiet afternoon, probably accidental',
  'a quiet frame from another long night',
  'archived before i could label it',
  'a raw memory from a lost drive',
  'it feels familiar but unnamed'
];

function chooseMemoryNote(file) {
  let hash = 0;
  for (let i = 0; i < file.length; i += 1) {
    hash = (hash * 31 + file.charCodeAt(i)) % memoryNotes.length;
  }
  return memoryNotes[hash];
}

function buildMetadata(file, index) {
  return {
    id: normalizeId(index),
    filename: file,
    title: path.parse(file).name,
    src: `/photos/${encodeURIComponent(file)}`,
    metadata: [
      `[FILE_ID: ${normalizeId(index)}]`,
      `[LOC: ARCHIVE]`,
      `[STATUS: ARCHIVED]`
    ],
    memory: chooseMemoryNote(file)
  };
}

function reloadPhotos() {
  try {
    fs.mkdirSync(photosDir, { recursive: true });
    const files = fs.readdirSync(photosDir);
    photoIndex = files
      .filter((file) => supportedExtensions.has(path.extname(file).toLowerCase()))
      .sort()
      .map((file, index) => buildMetadata(file, index));
  } catch (error) {
    console.error('Failed to reload photos:', error);
    photoIndex = [];
  }
}

function startWatch() {
  reloadPhotos();

  if (watcher) {
    return;
  }

  try {
    watcher = fs.watch(photosDir, { persistent: true }, () => {
      setTimeout(reloadPhotos, 150);
    });
  } catch (error) {
    console.error('Photo folder watcher failed:', error);
  }
}

function getMedia() {
  return photoIndex;
}

module.exports = {
  startWatch,
  getMedia
};
