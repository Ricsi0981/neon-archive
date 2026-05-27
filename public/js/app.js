function setActiveNavLink(page) {
  const links = document.querySelectorAll('.nav-link');
  links.forEach((link) => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if ((page === 'home' && href === 'index.html') || href.includes(page)) {
      link.classList.add('active');
    }
  });
}

let photosData = [];
let currentIndex = 0;

function setParallax() {
  document.addEventListener('mousemove', (event) => {
    const x = ((event.clientX / window.innerWidth) - 0.5) * 12;
    const y = ((event.clientY / window.innerHeight) - 0.5) * 12;
    document.body.style.setProperty('--offset-x', `${x}px`);
    document.body.style.setProperty('--offset-y', `${y}px`);
  });
}

function renderArtifact(photo, index) {
  const card = document.createElement('article');
  card.className = 'artifact-card';
  card.dataset.index = index;

  const titleBar = document.createElement('div');
  titleBar.className = 'artifact-window-titlebar';
  titleBar.innerHTML = `
    <span class="artifact-window-title">${photo.title}</span>
    <span class="window-control">_ ◻ X</span>
  `;

  const image = document.createElement('img');
  image.className = 'artifact-image';
  image.src = photo.src;
  image.alt = photo.title;
  image.addEventListener('click', () => openViewer(index));

  const metadata = document.createElement('div');
  metadata.className = 'artifact-meta';
  photo.metadata.forEach((line) => {
    const item = document.createElement('div');
    item.className = 'artifact-system-text';
    item.textContent = line;
    metadata.appendChild(item);
  });

  if (photo.memory) {
    const note = document.createElement('div');
    note.className = 'artifact-human-text';
    note.textContent = `“${photo.memory}”`;
    metadata.appendChild(note);
  }

  card.appendChild(titleBar);
  card.appendChild(image);
  card.appendChild(metadata);
  return card;
}

async function loadPhotos() {
  const status = document.getElementById('photo-status');
  const grid = document.getElementById('artifact-grid');
  if (!grid || !status) {
    return;
  }

  try {
    const response = await fetch('/api/photos');
    const data = await response.json();
    photosData = data.photos || [];

    grid.innerHTML = '';
    if (!photosData.length) {
      status.textContent = 'The archive is empty. Add media files to /photos and refresh.';
      return;
    }

    status.textContent = `${photosData.length} artifact(s) loaded.`;
    photosData.forEach((photo, index) => {
      grid.appendChild(renderArtifact(photo, index));
    });
  } catch (error) {
    status.textContent = 'Could not load archive data.';
    console.error(error);
  }
}

function openViewer(index) {
  currentIndex = ((index % photosData.length) + photosData.length) % photosData.length;
  const overlay = document.getElementById('viewer-overlay');
  overlay.setAttribute('aria-hidden', 'false');
  overlay.classList.add('viewer-visible');
  renderViewerImage();
}

function closeViewer() {
  const overlay = document.getElementById('viewer-overlay');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('viewer-visible');
}

function renderViewerImage() {
  const image = document.getElementById('viewer-image');
  const title = document.getElementById('viewer-title');
  const caption = document.getElementById('viewer-caption');
  const photo = photosData[currentIndex];
  if (!photo) {
    return;
  }

  image.src = photo.src;
  image.alt = photo.title;
  title.textContent = `${photo.title} • ${currentIndex + 1}/${photosData.length}`;
  caption.textContent = `${photo.filename}`;
}

function showPreviousViewerImage() {
  if (!photosData.length) {
    return;
  }
  currentIndex = (currentIndex - 1 + photosData.length) % photosData.length;
  renderViewerImage();
}

function showNextViewerImage() {
  if (!photosData.length) {
    return;
  }
  currentIndex = (currentIndex + 1) % photosData.length;
  renderViewerImage();
}

function setViewerHandlers() {
  const overlay = document.getElementById('viewer-overlay');
  const closeButton = document.getElementById('viewer-close');
  const prevButton = document.getElementById('viewer-prev');
  const nextButton = document.getElementById('viewer-next');

  if (!overlay || !closeButton || !prevButton || !nextButton) {
    return;
  }

  closeButton.addEventListener('click', closeViewer);
  prevButton.addEventListener('click', showPreviousViewerImage);
  nextButton.addEventListener('click', showNextViewerImage);

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      closeViewer();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (overlay.classList.contains('viewer-visible')) {
      if (event.key === 'Escape') {
        closeViewer();
      }
      if (event.key === 'ArrowLeft') {
        showPreviousViewerImage();
      }
      if (event.key === 'ArrowRight') {
        showNextViewerImage();
      }
    }
  });
}

function logDevtoolsMessage() {
  let logged = false;
  setInterval(() => {
    const threshold = 160;
    const widthOpen = window.outerWidth - window.innerWidth > threshold;
    const heightOpen = window.outerHeight - window.innerHeight > threshold;
    if (!logged && (widthOpen || heightOpen)) {
      logged = true;
      console.log('SYSTEM ACCESS GRANTED');
      console.log('NEON ARCHIVE CORE ACTIVE');
    }
  }, 1200);
}

function updateHomePreview(photo) {
  const titleEl = document.getElementById('home-preview-title');
  const metaEl = document.getElementById('home-preview-meta');
  const noteEl = document.getElementById('home-preview-note');
  if (!titleEl || !metaEl || !noteEl) {
    return;
  }

  if (!photo) {
    titleEl.textContent = '[FILE_ID: 0001]';
    metaEl.textContent = '[LOC: UNKNOWN] [STATUS: ARCHIVED]';
    noteEl.textContent = '“waiting for your photos to arrive in /photos”';
    return;
  }

  titleEl.textContent = `[FILE_ID: ${photo.id}]`;
  metaEl.textContent = photo.metadata.join(' ');
  noteEl.textContent = `“${photo.memory || 'a raw memory from a lost drive'}”`;
}

async function loadHomePreview() {
  try {
    const response = await fetch('/api/photos');
    const data = await response.json();
    const photos = data.photos || [];
    const previewPhoto = photos.length ? photos[0] : null;
    updateHomePreview(previewPhoto);
  } catch (error) {
    updateHomePreview(null);
    console.error('Home preview load failed:', error);
  }
}

function initPage() {
  const page = document.body.dataset.page || 'home';
  setActiveNavLink(page);
  setParallax();
  logDevtoolsMessage();

  if (page === 'home') {
    loadHomePreview();
  }

  if (page === 'photos') {
    loadPhotos();
    setViewerHandlers();
  }
}

document.addEventListener('DOMContentLoaded', initPage);
