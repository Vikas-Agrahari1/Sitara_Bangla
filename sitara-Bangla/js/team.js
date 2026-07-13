/**
 * Team page specific interactions
 * Animated progress bars, counters, testimonial carousel, particle canvas
 */

$(function() {
  'use strict';

  // ---------- ANIMATED PROGRESS BARS (trigger on scroll) ----------
  function animateProgressBars() {
    $('.progress-fill').each(function() {
      const $this = $(this);
      const targetWidth = $this.data('width');
      if (targetWidth && !$this.hasClass('animated')) {
        $this.css('--target-width', targetWidth + '%');
        $this.width(targetWidth + '%');
        $this.addClass('animated');
      }
    });
  }

  const expertiseSection = $('.expertise-item').first().closest('section');
  if (expertiseSection.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateProgressBars();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(expertiseSection[0]);
  }

  // ---------- ANIMATED COUNTERS (same as about page) ----------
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

  const counterSection = $('.counter-box').first().closest('section');
  if (counterSection.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterObserver.observe(counterSection[0]);
  }

  // ---------- TESTIMONIAL CAROUSEL (for team page) ----------
  let currentTestimonial = 0;
  const $track = $('#testimonialTrackTeam');
  const totalTestimonials = $track.children().length;

  function updateTestimonialPosition() {
    $track.css('transform', `translateX(-${currentTestimonial * 100}%)`);
  }

  $('.testimonial-next-team').on('click', () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateTestimonialPosition();
  });
  $('.testimonial-prev-team').on('click', () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateTestimonialPosition();
  });

  // Auto-play every 7 seconds
  let testimonialInterval = setInterval(() => {
    $('.testimonial-next-team').trigger('click');
  }, 7000);

  $('.testimonial-carousel').hover(
    () => clearInterval(testimonialInterval),
    () => {
      testimonialInterval = setInterval(() => {
        $('.testimonial-next-team').trigger('click');
      }, 7000);
    }
  );

  // ---------- SCROLL REVEAL ANIMATIONS ----------
  const revealElements = document.querySelectorAll('.leader-card, .team-card, .counter-box, .expertise-item, .glass-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
  revealElements.forEach(el => revealObserver.observe(el));

  // Add reveal classes to elements that need them
  $('.leader-card, .team-card, .counter-box, .expertise-item, .glass-card').addClass('reveal-fade');

  // ---------- PARTICLE CANVAS for Team Hero ----------
  const teamCanvas = document.getElementById('particleCanvasTeam');
  if (teamCanvas && !window.teamParticlesStarted) {
    window.teamParticlesStarted = true;
    let ctx = teamCanvas.getContext('2d');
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
      teamCanvas.width = canvasWidth;
      teamCanvas.height = canvasHeight;
      initParticles(canvasWidth, canvasHeight);
    }

    window.addEventListener('resize', () => resizeCanvas());
    resizeCanvas();
    animateParticles();
  }
});