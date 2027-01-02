document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons if loaded from CDN
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Theme Toggle (Light / Dark Mode)
  const themeToggleBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');

  const syncThemeIcons = () => {
    const isDark = document.documentElement.classList.contains('dark');
    if (sunIcon && moonIcon) {
      sunIcon.classList.toggle('hidden', !isDark);
      moonIcon.classList.toggle('hidden', isDark);
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  };

  syncThemeIcons();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      syncThemeIcons();
    });
  }

  // Mobile Hamburger Menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
      if (menuIconOpen && menuIconClose) {
        menuIconOpen.classList.toggle('hidden', !isHidden);
        menuIconClose.classList.toggle('hidden', isHidden);
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
        if (menuIconOpen && menuIconClose) {
          menuIconOpen.classList.remove('hidden');
          menuIconClose.classList.add('hidden');
        }
      });
    });
  }

  // Sticky Navbar Shadow + Active Link Highlighting + Scroll-to-Top
  const header = document.getElementById('site-header');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionIds = ['about', 'education', 'experience', 'skills', 'interests', 'contact'];

  const onScroll = () => {
    const scrollY = window.scrollY;

    if (header) {
      if (scrollY > 20) {
        header.classList.add('shadow-sm', 'border-slate-200/80', 'dark:border-slate-800/80');
      } else {
        header.classList.remove('shadow-sm', 'border-slate-200/80', 'dark:border-slate-800/80');
      }
    }

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('hidden', scrollY <= 400);
    }

    let current = '';
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom >= 140) {
          current = id;
          break;
        }
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isActive = href === `#${current}`;
      link.classList.toggle('text-gold-600', isActive);
      link.classList.toggle('bg-gold-50', isActive);
      link.classList.toggle('dark:text-gold-400', isActive);
      link.classList.toggle('dark:bg-stone-800/80', isActive);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
