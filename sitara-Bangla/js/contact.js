/**
 * Contact page – form handling, FAQ accordion, booking alerts, particles
 */
$(function() {
  'use strict';

  // ---------- FLOATING LABELS (already handled by CSS, but ensure placeholder behavior) ----------
  // Add 'valid' class for non-empty inputs on load
  $('.form-group input, .form-group select, .form-group textarea').each(function() {
    if ($(this).val().trim() !== '') $(this).addClass('filled');
  }).on('input', function() {
    if ($(this).val().trim() !== '') $(this).addClass('filled');
    else $(this).removeClass('filled');
  });

  // ---------- FORM SUBMISSION (simulated success) ----------
  $('#contactForm').on('submit', function(e) {
    e.preventDefault();
    let isValid = true;
    $('#contactForm input[required], #contactForm select[required], #contactForm textarea[required]').each(function() {
      if (!$(this).val()) isValid = false;
    });
    if (isValid) {
      $('#formSuccess').text('Thank you! Our team will reach out within 24 hours.').removeClass('hidden').fadeIn();
      $('#contactForm')[0].reset();
      setTimeout(() => $('#formSuccess').fadeOut(), 5000);
    } else {
      alert('Please fill all required fields.');
    }
  });

  // ---------- FAQ ACCORDION ----------
  $('.faq-question').on('click', function() {
    $(this).toggleClass('active');
    $(this).next('.faq-answer').slideToggle(300);
  });

  // ---------- BOOKING BUTTONS (demo alert) ----------
  $('.book-btn').on('click', function() {
    alert('Our team will contact you shortly to schedule your consultation.');
  });

  // ---------- SCROLL REVEAL ----------
  const revealElements = document.querySelectorAll('.contact-card, .why-card, .booking-card, .faq-item, .social-icon');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealElements.forEach(el => revealObserver.observe(el));
  $('.contact-card, .why-card, .booking-card, .faq-item, .social-icon').addClass('reveal-fade');

  // ---------- PARTICLE CANVAS for hero ----------
  const contactCanvas = document.getElementById('particleCanvasContact');
  if (contactCanvas && !window.contactParticlesStarted) {
    window.contactParticlesStarted = true;
    let ctx = contactCanvas.getContext('2d');
    let particles = [];
    let w = window.innerWidth, h = window.innerHeight;
    class Particle { constructor(w,h){ this.x=Math.random()*w; this.y=Math.random()*h; this.size=Math.random()*2+0.5; this.speedX=(Math.random()-0.5)*0.6; this.speedY=(Math.random()-0.5)*0.4; this.opacity=Math.random()*0.5+0.2; } update(w,h){ this.x+=this.speedX; this.y+=this.speedY; if(this.x>w) this.x=0; if(this.x<0) this.x=w; if(this.y>h) this.y=0; if(this.y<0) this.y=h; } draw(ctx){ ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fillStyle=`rgba(214,0,0,${this.opacity})`; ctx.fill(); } }
    function init(){ particles=[]; for(let i=0;i<(w*h)/15000;i++) particles.push(new Particle(w,h)); }
    function animate(){ ctx.clearRect(0,0,w,h); particles.forEach(p=>{ p.update(w,h); p.draw(ctx); }); requestAnimationFrame(animate); }
    window.addEventListener('resize',()=>{ w=window.innerWidth; h=window.innerHeight; contactCanvas.width=w; contactCanvas.height=h; init(); });
    contactCanvas.width=w; contactCanvas.height=h; init(); animate();
  }
});