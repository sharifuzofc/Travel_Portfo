document.addEventListener('DOMContentLoaded', () => {
  const tabs = Array.from(document.querySelectorAll('.filter-tabs .tab'));
  const journeyCards = Array.from(document.querySelectorAll('.journey-card'));
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const galleryTabs = Array.from(document.querySelectorAll('#gallery .filter-tabs .tab'));
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const hero = document.querySelector('.hero');
  const heroBackground = document.querySelector('.hero-background');
  const heroContent = document.querySelector('.hero-content');
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toastMessage');

  lucide.createIcons();

  function updateActiveTab(selectedButton, context) {
    context.forEach((button) => button.classList.remove('active'));
    selectedButton.classList.add('active');
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 3000);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      updateActiveTab(tab, tabs.filter((button) => !button.closest('#gallery')));
      journeyCards.forEach((card) => {
        const category = card.dataset.category;
        card.style.display = filter === 'all' || category === filter ? 'grid' : 'none';
      });
    });
  });

  galleryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const type = tab.dataset.gallery;
      updateActiveTab(tab, galleryTabs);
      galleryItems.forEach((item) => {
        const itemType = item.dataset.type;
        item.style.display = itemType === type ? 'grid' : 'none';
      });
    });
  });

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('open');
  });

  document.querySelectorAll('.nav-menu a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
      }
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      showToast('Please complete all fields before sending.');
      return;
    }

    contactForm.reset();
    showToast('Thank you! Your message has been received.');
  });

  const heroButton = document.querySelector('.button-primary[href="#journeys"]');
  if (heroButton) {
    heroButton.addEventListener('click', () => {
      document.getElementById('journeys').scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (hero && heroBackground && heroContent) {
    hero.addEventListener('pointermove', (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      heroBackground.style.transform = `translate3d(${x * 18}px, ${y * 18}px, 0) scale(1.03)`;
      heroContent.style.transform = `translate3d(${x * 10}px, ${y * 10}px, 0)`;
    });

    hero.addEventListener('pointerleave', () => {
      heroBackground.style.transform = 'translate3d(0, 0, 0) scale(1.03)';
      heroContent.style.transform = 'translate3d(0, 0, 0)';
    });
  }
});
