
  // Dynamic smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  document.querySelectorAll('a[data-path="impact"]').forEach(link => {
    link.dataset.path = 'clients';
    link.href = '#clients';
    link.textContent = 'Clients';
  });

  const favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/png';
  favicon.href = 'gglogo.png';
  document.head.appendChild(favicon);

  // Mobile side navbar toggle
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuButton = document.getElementById('mobileMenuButton');
  const mobileMenuPanel = document.getElementById('mobileMenuPanel');
  const closeMobileMenuBtn = document.getElementById('closeMobileMenu');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  let mobileMenuCloseTimer;

  function openMobileMenu() {
    window.clearTimeout(mobileMenuCloseTimer);
    mobileMenu.classList.remove('hidden');
    mobileMenuOverlay.style.opacity = '0';
    mobileMenuPanel.classList.add('translate-x-full');
    requestAnimationFrame(() => {
      mobileMenuOverlay.style.opacity = '1';
      mobileMenuPanel.classList.remove('translate-x-full');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenuPanel.classList.add('translate-x-full');
    mobileMenuOverlay.style.opacity = '0';
    mobileMenuCloseTimer = window.setTimeout(() => {
      mobileMenu.classList.add('hidden');
      document.body.style.overflow = '';
    }, 300);
  }

  if (mobileMenuButton && mobileMenu && mobileMenuPanel) {
    mobileMenuButton.addEventListener('click', openMobileMenu);
    closeMobileMenuBtn.addEventListener('click', closeMobileMenu);
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);

    document.querySelectorAll('#mobileMenu a[href^="#"]').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        closeMobileMenu();
      }
    });
  }

  // Keep the footer focused on the current Kannur operations contact details.
  const footer = document.querySelector('footer');
  document.querySelectorAll('img[alt="Green Globe Corporate Logo"], img[alt="Green Globe Logo"]').forEach(logo => {
    logo.src = 'gglogo.png';
  });

  if (footer) {
    footer.querySelectorAll('a[href="#privacy"], a[href="#compliance"], a[href="#terms"]').forEach(link => {
      link.remove();
    });
    footer.querySelectorAll('a').forEach(link => {
      if (/Privacy Policy|CPCB Regulatory Compliance|Terms of Service/.test(link.textContent)) {
        link.remove();
      }
    });

    footer.querySelectorAll('p').forEach(paragraph => {
      if (paragraph.textContent.includes('Green Globe Recycle')) {
        const footerRow = paragraph.parentElement;
        footerRow.classList.remove('md:flex-row', 'justify-between');
        footerRow.classList.add('justify-center');
        paragraph.classList.add('text-center');
      }
    });

    footer.querySelectorAll('span').forEach(span => {
      if (span.textContent.includes('ISO 14001:2015')) {
        span.parentElement.remove();
      }

      if (span.textContent.includes('Kasargod District Zone')) {
        const zone = span.closest('.flex.items-center.gap-space-xs');
        if (zone) {
          zone.nextElementSibling?.remove();
          zone.remove();
        }
      }

      if (span.textContent.trim() === 'Quick Links') {
        span.closest('.lg\\:col-span-2')?.remove();
      }
    });

    footer.querySelectorAll('span').forEach(span => {
      if (span.textContent.includes('Kannur District Zone')) {
        const address = span.parentElement?.nextElementSibling;
        if (address) {
          address.textContent = 'CHUNDPARAMBA, KANNUR, Kerala 670633';
        }
      }

    });
  }
