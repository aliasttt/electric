/**
 * Ömer Usta Elektrik - Kurumsal Site JavaScript
 * Navbar, scroll progress, carousel, counters, scroll reveal, gallery filter
 */

(function () {
  'use strict';

  // ----- Scroll Progress Bar -----
  var scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    function updateScrollProgress() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var height = document.documentElement.scrollHeight - window.innerHeight;
      var percent = height > 0 ? (scrollTop / height) * 100 : 0;
      scrollProgress.style.width = percent + '%';
    }
    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress();
  }

  // ----- Sticky Navbar -----
  var navbar = document.getElementById('navbar');
  if (navbar) {
    function toggleNavbarScroll() {
      if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', toggleNavbarScroll);
    toggleNavbarScroll();
  }

  // ----- Hamburger Menu -----
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ----- Scroll Reveal -----
  var revealEls = document.querySelectorAll('.reveal');
  function reveal() {
    var windowHeight = window.innerHeight;
    var revealPoint = 120;
    revealEls.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < windowHeight - revealPoint) {
        el.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', reveal);
  window.addEventListener('load', reveal);
  reveal();

  // ----- Animated Counters -----
  var statNumbers = document.querySelectorAll('.stat-number');
  var countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    var statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;
    var top = statsSection.getBoundingClientRect().top;
    if (top > window.innerHeight) return;

    countersAnimated = true;
    statNumbers.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      var duration = 2000;
      var step = target / (duration / 16);
      var current = 0;

      function updateCounter() {
        current += step;
        if (current < target) {
          el.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          el.textContent = target;
        }
      }
      updateCounter();
    });
  }

  window.addEventListener('scroll', function () {
    if (countersAnimated) return;
    animateCounters();
  });
  window.addEventListener('load', animateCounters);

  // ----- Testimonials Carousel -----
  var track = document.getElementById('testimonialsTrack');
  var dotsContainer = document.getElementById('testimonialsDots');
  if (track && dotsContainer) {
    var slides = track.querySelectorAll('.testimonial-slide');
    var total = slides.length;
    var currentIndex = 0;
    var autoplayMs = 5000;
    var autoplayTimer;

    function createDots() {
      dotsContainer.innerHTML = '';
      for (var i = 0; i < total; i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Yorum ' + (i + 1));
        dot.addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-index'), 10);
          goToSlide(idx);
          resetAutoplay();
        });
        dot.setAttribute('data-index', i);
        dotsContainer.appendChild(dot);
      }
    }

    function goToSlide(index) {
      currentIndex = index;
      if (currentIndex >= total) currentIndex = 0;
      if (currentIndex < 0) currentIndex = total - 1;
      track.style.transform = 'translateX(-' + currentIndex * 100 + '%)';
      dotsContainer.querySelectorAll('.dot').forEach(function (d, i) {
        d.classList.toggle('active', i === currentIndex);
      });
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function resetAutoplay() {
      clearInterval(autoplayTimer);
      autoplayTimer = setInterval(nextSlide, autoplayMs);
    }

    createDots();
    autoplayTimer = setInterval(nextSlide, autoplayMs);
  }

  // ----- Gallery Filter -----
  var filters = document.getElementById('galleryFilters');
  var galleryGrid = document.getElementById('galleryGrid');
  if (filters && galleryGrid) {
    var items = galleryGrid.querySelectorAll('.gallery-item');
    filters.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = this.getAttribute('data-filter');
        filters.querySelectorAll('button').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        items.forEach(function (item) {
          var cat = item.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            item.classList.remove('hide');
          } else {
            item.classList.add('hide');
          }
        });
      });
    });
  }

  // ----- Contact Form -----
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name');
      var phone = document.getElementById('phone');
      var service = document.getElementById('service');
      var message = document.getElementById('message');
      if (name && name.value && phone && phone.value && service && service.value) {
        alert('Mesajınız alındı. En kısa sürede sizinle iletişime geçeceğiz.');
        contactForm.reset();
        if (service.options[0]) service.selectedIndex = 0;
      }
    });
  }

  // Floating label for select (some browsers don't support :valid on select well)
  var serviceSelect = document.getElementById('service');
  if (serviceSelect) {
    serviceSelect.addEventListener('change', function () {
      this.classList.toggle('has-value', this.value !== '');
    });
  }
})();
