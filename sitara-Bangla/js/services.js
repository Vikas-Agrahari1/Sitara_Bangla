/**
 * Services page – accordion, testimonial carousel, form submission, particles
 */
$(function() {
  'use strict';

  // ---------- FAQ ACCORDION ----------
  $('.accordion-header').on('click', function() {
    const $this = $(this);
    $this.toggleClass('active');
    $this.next('.accordion-content').slideToggle(300);
    $this.find('i').toggleClass('fa-chevron-down fa-chevron-up');
  });

  // ---------- TESTIMONIAL CAROUSEL ----------
  let currentTestimonial = 0;
  const $track = $('#testimonialTrackServices');
  const totalTestimonials = $track.children().length;
  function updateTestiPosition() { $track.css('transform', `translateX(-${currentTestimonial * 100}%)`); }
  $('.testi-next-services').on('click', () => { currentTestimonial = (currentTestimonial + 1) % totalTestimonials; updateTestiPosition(); });
  $('.testi-prev-services').on('click', () => { currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials; updateTestiPosition(); });
  let testiInterval = setInterval(() => { $('.testi-next-services').trigger('click'); }, 7000);
  $('.testimonial-carousel-services').hover(() => clearInterval(testiInterval), () => { testiInterval = setInterval(() => { $('.testi-next-services').trigger('click'); }, 7000); });

  // ---------- FORM SUBMISSION (simulated) ----------
  $('#inquiryForm').on('submit', function(e) {
    e.preventDefault();
    $('#formMessage').text('Thank you! We will get back to you soon.').removeClass('hidden').fadeIn().delay(3000).fadeOut();
    this.reset();
  });

  // ---------- SCROLL REVEAL ----------
  const revealElements = document.querySelectorAll('.featured-project, .service-card, .feature-card, .project-card, .process-step, .accordion-item');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); revealObserver.unobserve(entry.target); } });
  }, { threshold: 0.2 });
  revealElements.forEach(el => revealObserver.observe(el));
  $('.featured-project, .service-card, .feature-card, .project-card, .process-step, .accordion-item').addClass('reveal-fade');

  // ---------- PARTICLE CANVAS for hero ----------
  const servCanvas = document.getElementById('particleCanvasServices');
  if (servCanvas && !window.servParticlesStarted) {
    window.servParticlesStarted = true;
    let ctx = servCanvas.getContext('2d');
    let particles = [];
    let w = window.innerWidth, h = window.innerHeight;
    class Particle { constructor(w,h){ this.x=Math.random()*w; this.y=Math.random()*h; this.size=Math.random()*2+0.5; this.speedX=(Math.random()-0.5)*0.6; this.speedY=(Math.random()-0.5)*0.4; this.opacity=Math.random()*0.5+0.2; } update(w,h){ this.x+=this.speedX; this.y+=this.speedY; if(this.x>w) this.x=0; if(this.x<0) this.x=w; if(this.y>h) this.y=0; if(this.y<0) this.y=h; } draw(ctx){ ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fillStyle=`rgba(214,0,0,${this.opacity})`; ctx.fill(); } }
    function init(){ particles=[]; for(let i=0;i<(w*h)/15000;i++) particles.push(new Particle(w,h)); }
    function animate(){ ctx.clearRect(0,0,w,h); particles.forEach(p=>{ p.update(w,h); p.draw(ctx); }); requestAnimationFrame(animate); }
    window.addEventListener('resize',()=>{ w=window.innerWidth; h=window.innerHeight; servCanvas.width=w; servCanvas.height=h; init(); });
    servCanvas.width=w; servCanvas.height=h; init(); animate();
  }
});