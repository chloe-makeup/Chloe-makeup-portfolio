// Chloe Makeup — Interactive Portfolio, Filters & Multi-photo Lightbox Script

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');
  const servicesGrid = document.getElementById('servicesGrid');

  const galleryFilterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryGrid = document.getElementById('galleryGrid');

  const bookServiceButtons = document.querySelectorAll('.btn-book-service');
  const contactSection = document.getElementById('contact');

  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxStage = document.getElementById('lightboxStage');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxTriggers = document.querySelectorAll('[data-lightbox-src], [data-lightbox-gallery]');

  let currentAlbum = [];
  let currentIndex = 0;
  let currentTitle = '';
  let touchStartX = 0;

  // Sticky header shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Reusable filter setup for Services & Gallery
  const setupFilterGroup = (buttons, items, container) => {
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedFilter = btn.dataset.filter;

        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        items.forEach((item) => {
          const category = item.dataset.category;
          if (selectedFilter === 'all' || category === selectedFilter) {
            item.classList.remove('is-hidden');
          } else {
            item.classList.add('is-hidden');
          }
        });

        if (container) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        }
      });
    });
  };

  setupFilterGroup(filterButtons, serviceCards, servicesGrid);
  setupFilterGroup(galleryFilterButtons, galleryItems, galleryGrid);

  // Scroll to contact / Zalo QR section when clicking "Đặt lịch" on a card
  bookServiceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Render active slide inside Lightbox
  const renderLightboxSlide = () => {
    if (!lightboxImg || !lightboxCaption || currentAlbum.length === 0) return;

    lightboxImg.src = currentAlbum[currentIndex];
    lightboxImg.alt = `${currentTitle} (${currentIndex + 1}/${currentAlbum.length})`;
    lightboxCaption.textContent = currentTitle;

    const hasMultiple = currentAlbum.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !hasMultiple;
    if (lightboxNext) lightboxNext.hidden = !hasMultiple;
    if (lightboxCounter) {
      lightboxCounter.hidden = !hasMultiple;
      lightboxCounter.textContent = `${currentIndex + 1} / ${currentAlbum.length}`;
    }
  };

  const openLightbox = (images, title) => {
    if (!lightbox || images.length === 0) return;
    currentAlbum = images;
    currentIndex = 0;
    currentTitle = title || 'Layout makeup Chloe Makeup';
    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  const showPrevSlide = () => {
    if (currentAlbum.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentAlbum.length) % currentAlbum.length;
    renderLightboxSlide();
  };

  const showNextSlide = () => {
    if (currentAlbum.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentAlbum.length;
    renderLightboxSlide();
  };

  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const galleryAttr = trigger.dataset.lightboxGallery;
      const singleSrc = trigger.dataset.lightboxSrc;
      const title = trigger.dataset.lightboxTitle;

      const images = galleryAttr
        ? galleryAttr.split(',').map((s) => s.trim()).filter(Boolean)
        : singleSrc
          ? [singleSrc]
          : [];

      openLightbox(images, title);
    });
  });

  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevSlide);
  if (lightboxNext) lightboxNext.addEventListener('click', showNextSlide);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  // Keyboard navigation inside Lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevSlide();
    if (e.key === 'ArrowRight') showNextSlide();
  });

  // Mobile touch swipe inside Lightbox
  if (lightboxStage) {
    lightboxStage.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lightboxStage.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) showPrevSlide();
          else showNextSlide();
        }
      },
      { passive: true }
    );
  }
});
