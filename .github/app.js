const galleryEl = document.getElementById('gallery');
const countEl = document.getElementById('photo-count');
const emptyEl = document.getElementById('empty-state');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.getElementById('lightbox-close');
const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');

let photos = [];
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  const item = photos[currentIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.title;
  lightboxCaption.textContent = item.title;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

function showRelative(delta) {
  if (!photos.length) return;
  const nextIndex = (currentIndex + delta + photos.length) % photos.length;
  openLightbox(nextIndex);
}

closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', () => showRelative(-1));
nextBtn.addEventListener('click', () => showRelative(1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showRelative(-1);
  if (event.key === 'ArrowRight') showRelative(1);
});

async function loadGallery() {
  try {
    const res = await fetch('photos.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load photos.json');
    photos = await res.json();

    countEl.textContent = `총 ${photos.length}장의 사진`;
    if (!photos.length) {
      emptyEl.hidden = false;
      return;
    }

    const fragment = document.createDocumentFragment();
    photos.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'photo-card';
      btn.addEventListener('click', () => openLightbox(index));

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      img.loading = 'lazy';

      const title = document.createElement('span');
      title.className = 'title';
      title.textContent = item.title;

      btn.append(img, title);
      fragment.append(btn);
    });

    galleryEl.append(fragment);
  } catch (err) {
    console.error(err);
    countEl.textContent = '사진 목록을 불러오지 못했습니다.';
    emptyEl.hidden = false;
  }
}

loadGallery();