/**
 * সিতারা বাংলা – Cinematic Production Studio
 * Production‑ready JavaScript (jQuery + Vanilla)
 * Features: Preloader, Sticky Nav, Cursor Glow, Particle Canvas,
 * Scroll Reveal, Video Modal, Testimonial Slider, Theme Toggle, Parallax, Hero Slider
 */

(function($, window, document) {
  'use strict';

  // -------------------- Utility Functions --------------------
  const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  };

  // -------------------- DOM Ready --------------------
  $(function() {
    // ---------- PRELOADER ----------
    setTimeout(() => {
      $('#preloader').fadeOut(800, function() {
        $(this).remove();
      });
    }, 1200);

    // ---------- STICKY NAVBAR + BACK TO TOP ----------
    const $mainNav = $('#mainNav');
    const $backToTop = $('#backToTop');

    const handleScroll = throttle(() => {
      const scrollTop = $(window).scrollTop();
      if (scrollTop > 50) {
        $mainNav.addClass('navbar-scrolled');
      } else {
        $mainNav.removeClass('navbar-scrolled');
      }

      if (scrollTop > 600) {
        $backToTop.addClass('show').css('display', 'flex');
      } else {
        $backToTop.removeClass('show').css('display', 'none');
      }
    }, 100);

    $(window).on('scroll', handleScroll);
    handleScroll(); // initial check

    // ---------- SMOOTH SCROLL FOR ANCHOR LINKS ----------
    $('a[href^="#"]').on('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const $target = $(targetId);
      if ($target.length) {
        e.preventDefault();
        $('html, body').stop().animate({
          scrollTop: $target.offset().top - 80
        }, 1000, 'swing');
        // close mobile menu if open
        $('#mobileMenu').addClass('translate-x-full');
      }
    });

    // ---------- MOBILE MENU ----------
    $('#menuToggle').on('click', () => $('#mobileMenu').removeClass('translate-x-full'));
    $('#closeMenu').on('click', () => $('#mobileMenu').addClass('translate-x-full'));

    // ---------- CURSOR GLOW (Desktop Only) ----------
    if (window.innerWidth > 1024) {
      $(document).on('mousemove', function(e) {
        $('#cursor-glow').css({
          left: e.clientX - 200,
          top: e.clientY - 200
        });
      });
    }

    // ---------- PARTICLE SYSTEM (Cinematic floating particles) ----------
    const canvas = document.getElementById('particleCanvas');
    let particleAnimationId = null;

    if (canvas) {
      let ctx = canvas.getContext('2d');
      let particlesArray = [];
      let canvasWidth = window.innerWidth;
      let canvasHeight = window.innerHeight;

      class Particle {
        constructor(width, height) {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.size = Math.random() * 2.5 + 0.5;
          this.speedX = (Math.random() - 0.5) * 0.6;
          this.speedY = (Math.random() - 0.5) * 0.4;
          this.opacity = Math.random() * 0.5 + 0.2;
        }
        update(width, height) {
          this.x += this.speedX;
          this.y += this.speedY;
          if (this.x > width) this.x = 0;
          if (this.x < 0) this.x = width;
          if (this.y > height) this.y = 0;
          if (this.y < 0) this.y = height;
        }
        draw(ctx) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(214, 0, 0, ${this.opacity})`;
          ctx.fill();
        }
      }

      function initParticles(width, height) {
        particlesArray = [];
        const numberOfParticles = (width * height) / 15000;
        for (let i = 0; i < numberOfParticles; i++) {
          particlesArray.push(new Particle(width, height));
        }
      }

      function animateParticles() {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        for (let p of particlesArray) {
          p.update(canvasWidth, canvasHeight);
          p.draw(ctx);
        }
        particleAnimationId = requestAnimationFrame(animateParticles);
      }

      function resizeCanvas() {
        canvasWidth = window.innerWidth;
        canvasHeight = window.innerHeight;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
        initParticles(canvasWidth, canvasHeight);
      }

      window.addEventListener('resize', throttle(resizeCanvas, 150));
      resizeCanvas();
      animateParticles();

      // optional: cancel animation on page unload (good practice)
      $(window).on('beforeunload', () => {
        if (particleAnimationId) cancelAnimationFrame(particleAnimationId);
      });
    }

    // ---------- SCROLL REVEAL (Intersection Observer) ----------
    const revealElements = document.querySelectorAll('.reveal-fade, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );
    revealElements.forEach(el => observer.observe(el));

    // ---------- VIDEO MODAL (jQuery) ----------
    const $videoModal = $('#videoModal');
    const $modalIframe = $('#modalIframe');

    $('.video-card').on('click', function() {
      const videoUrl = $(this).data('video');
      if (videoUrl) {
        $modalIframe.attr('src', videoUrl);
        $videoModal.addClass('show').fadeIn(300);
        $('body').css('overflow', 'hidden');
      }
    });

    const closeModal = () => {
      $modalIframe.attr('src', '');
      $videoModal.removeClass('show').fadeOut(300);
      $('body').css('overflow', 'auto');
    };

    $('#closeModal, #videoModal').on('click', function(e) {
      if (e.target === this) closeModal();
    });

    // ---------- TESTIMONIAL SLIDER ----------
    let currentIndex = 0;
    const $slider = $('#testimonialSlider');
    const slides = $slider.find('.w-full');
    const totalSlides = slides.length;
    let autoSlideInterval;

    const updateSliderPosition = () => {
      $slider.css('transform', `translateX(-${currentIndex * 100}%)`);
    };

    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateSliderPosition();
    };

    const prevSlide = () => {
      currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      updateSliderPosition();
    };

    $('#nextSlide').on('click', nextSlide);
    $('#prevSlide').on('click', prevSlide);

    const startAutoSlide = () => {
      if (autoSlideInterval) clearInterval(autoSlideInterval);
      autoSlideInterval = setInterval(nextSlide, 6000);
    };
    const stopAutoSlide = () => clearInterval(autoSlideInterval);

    startAutoSlide();

    // Pause auto‑slide on hover over the slider container
    const $sliderContainer = $('.testimonial-slider-container');
    if ($sliderContainer.length) {
      $sliderContainer.hover(stopAutoSlide, startAutoSlide);
    } else {
      // fallback: pause on slider area
      $slider.closest('.max-w-4xl').hover(stopAutoSlide, startAutoSlide);
    }

    // ---------- BACK TO TOP BUTTON ----------
    $('#backToTop').on('click', () => {
      $('html, body').animate({ scrollTop: 0 }, 'smooth');
    });

    // ---------- THEME TOGGLE with LOCALSTORAGE ----------
    // const $themeToggle = $('#themeToggle');
    // const currentTheme = localStorage.getItem('theme');
    // if (currentTheme === 'light') {
    //   $('body').addClass('light-mode');
    //   $themeToggle.html('<i class="fas fa-moon text-gray-800"></i>');
    // } else {
    //   $('body').removeClass('light-mode');
    //   $themeToggle.html('<i class="fas fa-sun text-yellow-300"></i>');
    // }

    // $themeToggle.on('click', () => {
    //   if ($('body').hasClass('light-mode')) {
    //     $('body').removeClass('light-mode');
    //     localStorage.setItem('theme', 'dark');
    //     $themeToggle.html('<i class="fas fa-sun text-yellow-300"></i>');
    //   } else {
    //     $('body').addClass('light-mode');
    //     localStorage.setItem('theme', 'light');
    //     $themeToggle.html('<i class="fas fa-moon text-gray-800"></i>');
    //   }
    // });

    // ---------- PARALLAX HERO (video only) ----------
    const $heroVideo = $('#home video');
    if ($heroVideo.length) {
      $(window).on('scroll', throttle(() => {
        const scroll = $(window).scrollTop();
        $heroVideo.css('transform', `translateY(${scroll * 0.2}px)`);
      }, 50));
    }
  });

  // ---------- HERO BACKGROUND SLIDER (Fade, Autoplay, Infinite) ----------
  $(function() {
    const $sliderContainer = $('.hero-slider');
    if (!$sliderContainer.length) return;

    let currentIndex = 0;
    const $slides = $sliderContainer.find('.slide');
    const totalSlides = $slides.length;
    let interval;

    const showSlide = index => {
      $slides.removeClass('active');
      $slides.eq(index).addClass('active');
    };

    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % totalSlides;
      showSlide(currentIndex);
    };

    const startSlider = () => {
      if (interval) clearInterval(interval);
      interval = setInterval(nextSlide, 5000);
    };

    // Preload all slider images to prevent flicker
    $slides.each(function() {
      const img = this.querySelector('img');
      if (img) {
        const preloader = new Image();
        preloader.src = img.src;
      }
    });

    showSlide(0);
    startSlider();

    // Optional: pause on hover (uncomment if needed)
    // $sliderContainer.hover(() => clearInterval(interval), startSlider);
  });

})(window.jQuery, window, document);