/**
 * About page specific interactions
 * Animated counters, testimonial carousel, particle canvas (if needed)
 */

$(function() {
  'use strict';

  // ---------- ANIMATED COUNTERS (trigger when in view) ----------
  function startCounters() {
    $('.counter').each(function() {
      const $this = $(this);
      const target = parseInt($this.data('target'), 10);
      let count = 0;
      const updateCounter = setInterval(() => {
        if (count < target) {
          count++;
          $this.text(count);
        } else {
          clearInterval(updateCounter);
        }
      }, 30);
    });
  }

  // Trigger counters when the counter section comes into view
  const counterSection = $('.counter-box').first().closest('section');
  if (counterSection.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(counterSection[0]);
  }

  // ---------- TESTIMONIAL CAROUSEL (for about page) ----------
  let currentTestimonial = 0;
  const $track = $('#testimonialTrack');
  const totalTestimonials = $track.children().length;

  function updateTestimonialPosition() {
    $track.css('transform', `translateX(-${currentTestimonial * 100}%)`);
  }

  $('.testimonial-next').on('click', () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonialPosition();
  });
  $('.testimonial-prev').on('click', () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateTestimonialPosition();
  });

  // Auto-play testimonial every 7 seconds
  let testimonialInterval = setInterval(() => {
    $('.testimonial-next').trigger('click');
  }, 7000);

  $('.testimonial-carousel').hover(
    () => clearInterval(testimonialInterval),
    () => {
      testimonialInterval = setInterval(() => {
        $('.testimonial-next').trigger('click');
      }, 7000);
    }
  );

  // ---------- SCROLL REVEAL ANIMATIONS (for about page elements) ----------
  const revealElements = document.querySelectorAll('.glass-card, .team-card, .counter-box, .step-item, .service-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
  revealElements.forEach(el => revealObserver.observe(el));

  // Add the revealed class style (already defined in global CSS)
  // Just ensure they start hidden (they already have .reveal-fade etc. added manually in HTML)
  // For elements that don't have the base reveal classes, add them
  $('.glass-card, .team-card, .counter-box, .step-item, .service-card').addClass('reveal-fade');

  // ---------- PARTICLE CANVAS for About Hero (optional – reuse global but separate canvas) ----------
  const aboutCanvas = document.getElementById('particleCanvasAbout');
  if (aboutCanvas && !window.aboutParticlesStarted) {
    window.aboutParticlesStarted = true;
    let ctx = aboutCanvas.getContext('2d');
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
      requestAnimationFrame(animateParticles);
    }

    function resizeCanvas() {
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      aboutCanvas.width = canvasWidth;
      aboutCanvas.height = canvasHeight;
      initParticles(canvasWidth, canvasHeight);
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
    });
    resizeCanvas();
    animateParticles();
  }
});