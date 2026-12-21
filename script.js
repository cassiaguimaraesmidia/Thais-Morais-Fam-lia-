document.addEventListener('DOMContentLoaded', () => {
  // O navegador pode bloquear autoplay; o controle permanece disponível para iniciar manualmente.
  const audio = document.getElementById('christmasMusic');
  const player = document.querySelector('.music-player');
  const playButton = document.getElementById('musicToggle');
  const status = document.getElementById('musicStatus');
  const progress = document.getElementById('musicProgress');
  const volume = document.getElementById('musicVolume');

  if (!audio || !player || !playButton || !status || !progress || !volume) return;

  const setPlaying = (playing) => {
    player.classList.toggle('is-playing', playing);
    playButton.setAttribute('aria-pressed', String(playing));
    playButton.setAttribute('aria-label', playing ? 'Pausar Jingle Bell Rock' : 'Reproduzir Jingle Bell Rock');
    status.textContent = playing ? 'Reproduzindo agora' : 'Toque para ouvir';
  };

  async function startMusic() {
    try {
      await audio.play();
      setPlaying(true);
      return true;
    } catch (error) {
      setPlaying(false);
      status.textContent = 'Toque para iniciar a música';
      return false;
    }
  }

  audio.volume = Number(volume.value);
  startMusic();

  playButton.addEventListener('click', async () => {
    if (audio.paused) await startMusic();
    else audio.pause();
  });
  audio.addEventListener('play', () => setPlaying(true));
  audio.addEventListener('pause', () => setPlaying(false));
  audio.addEventListener('error', () => {
    setPlaying(false);
    status.textContent = 'Música indisponível';
  });
  audio.addEventListener('timeupdate', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0 && !progress.matches(':active')) {
      progress.value = String((audio.currentTime / audio.duration) * 100);
    }
  });
  audio.addEventListener('loadedmetadata', () => { progress.value = '0'; });
  progress.addEventListener('input', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    }
  });
  volume.addEventListener('input', () => {
    audio.volume = Number(volume.value);
    audio.muted = audio.volume === 0;
  });
});

// Galeria com visualização ampliada, navegação e suporte a teclado.
document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.photo-card'));
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');
  const closeButton = document.getElementById('lightboxClose');
  const previousButton = document.getElementById('lightboxPrev');
  const nextButton = document.getElementById('lightboxNext');

  if (!cards.length || !lightbox || !lightboxImage || !caption || !closeButton || !previousButton || !nextButton) return;

  let currentIndex = 0;
  let lastTrigger = null;

  const showPhoto = (index) => {
    currentIndex = (index + cards.length) % cards.length;
    const card = cards[currentIndex];
    const image = card.querySelector('img');
    const source = card.dataset.full || image?.currentSrc || image?.src;
    if (!source) return;
    lightboxImage.src = source;
    lightboxImage.alt = card.dataset.alt || image?.alt || 'Fotografia da sessão de Natal';
    const label = card.querySelector('.photo-overlay span')?.textContent?.trim() || `Fotografia ${currentIndex + 1}`;
    caption.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}  ·  ${label}`;
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger;
    showPhoto(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeButton.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    lightboxImage.removeAttribute('src');
    if (lastTrigger) lastTrigger.focus();
  };

  cards.forEach((card, index) => {
    card.addEventListener('click', () => openLightbox(index, card));
  });
  closeButton.addEventListener('click', closeLightbox);
  previousButton.addEventListener('click', () => showPhoto(currentIndex - 1));
  nextButton.addEventListener('click', () => showPhoto(currentIndex + 1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
  });
});
