/**
 * Gallery page – masonry layout, filter, lightbox, video modal, particles
 */
$(function() {
  'use strict';

  // ---------- GALLERY IMAGES DATA (with categories) ----------
  const galleryItems = [
    { src: "images/maharani.webp", category: "stills", title: "মহারাণী - Palace Scene" },
    { src: "images/niltara.webp", category: "stills", title: "নীল তারা - Dream Sequence" },
    { src: "images/annantv.webp", category: "stills", title: "অনন্ত আঁধার - Climax" },
    { src: "images/banner.webp", category: "bts", title: "Director with actors" },
    { src: "images/bc1.webp", category: "bts", title: "Camera setup on set" },
    { src: "images/bc2.webp", category: "bts", title: "Sound mixing session" },
    { src: "images/bc3.webp", category: "web", title: "Web series shoot" },
    { src: "images/mayabristi.webp", category: "music", title: "Music video production" },
    { src: "images/logo.svg", category: "ad", title: "Commercial ad shoot" },
    { src: "images/anubhut.webp", category: "doc", title: "Documentary moment" },
    { src: "images/display.svg", category: "event", title: "Award ceremony" },
    { src: "images/team.webp", category: "photo", title: "Creative still photography" }
  ];

  // Render masonry gallery
  function renderGallery(filter = "all") {
    const filtered = filter === "all" ? galleryItems : galleryItems.filter(item => item.category === filter);
    let html = '';
    filtered.forEach(item => {
      html += `<div class="grid-item relative group"><img src="${item.src}" alt="${item.title}" class="w-full rounded-xl cursor-pointer gallery-img"><div class="caption absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition">${item.title}</div></div>`;
    });
    $('#galleryMasonry').html(html);
    // Reinitialize masonry after content load
    imagesLoaded('#galleryMasonry', function() {
      new Masonry('#galleryMasonry', {
        itemSelector: '.grid-item',
        columnWidth: '.grid-item',
        gutter: 24,
        percentPosition: true
      });
    });
    attachLightboxEvents();
  }

  function attachLightboxEvents() {
    $('.gallery-img').off('click').on('click', function() {
      const src = $(this).attr('src');
      openLightbox(src);
    });
  }

  // Lightbox
  let currentLightboxImages = [];
  let currentIndex = 0;
  function openLightbox(src) {
    currentLightboxImages = $('.gallery-img').map(function() { return $(this).attr('src'); }).get();
    currentIndex = currentLightboxImages.indexOf(src);
    updateLightbox();
    $('#lightbox').addClass('flex').removeClass('hidden');
    $('body').css('overflow', 'hidden');
  }
  function updateLightbox() {
    $('#lightbox-img').attr('src', currentLightboxImages[currentIndex]);
    $('#lightboxCounter').text(`${currentIndex+1} / ${currentLightboxImages.length}`);
  }
  $('#closeLightbox, #lightbox').on('click', function(e) {
    if (e.target === this) {
      $('#lightbox').removeClass('flex').addClass('hidden');
      $('body').css('overflow', 'auto');
    }
  });
  $('#nextLightbox').on('click', () => {
    currentIndex = (currentIndex + 1) % currentLightboxImages.length;
    updateLightbox();
  });
  $('#prevLightbox').on('click', () => {
    currentIndex = (currentIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
    updateLightbox();
  });
  $(document).on('keydown', function(e) {
    if ($('#lightbox').hasClass('flex')) {
      if (e.key === 'ArrowRight') $('#nextLightbox').click();
      if (e.key === 'ArrowLeft') $('#prevLightbox').click();
      if (e.key === 'Escape') $('#closeLightbox').click();
    }
  });

  // Filter functionality
  $('.filter-btn').on('click', function() {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');
    renderGallery(filter);
  });

  // Initial render
  renderGallery('all');

  // ---------- VIDEO MODAL ----------
  $('.video-card').on('click', function() {
    const videoUrl = $(this).data('video');
    $('#galleryVideoIframe').attr('src', videoUrl);
    $('#videoModalGallery').addClass('flex').removeClass('hidden');
    $('body').css('overflow', 'hidden');
  });
  $('#closeVideoModal, #videoModalGallery').on('click', function(e) {
    if (e.target === this) {
      $('#galleryVideoIframe').attr('src', '');
      $('#videoModalGallery').removeClass('flex').addClass('hidden');
      $('body').css('overflow', 'auto');
    }
  });

  // Collection button alert
  $('.view-collection').on('click', function() {
    alert('Full collection coming soon. Stay tuned!');
  });

  // ---------- SCROLL REVEAL ----------
  const revealElements = document.querySelectorAll('.collection-card, .award-card, .video-card, .insta-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealElements.forEach(el => revealObserver.observe(el));
  $('.collection-card, .award-card, .video-card, .insta-card').addClass('reveal-fade');

  // ---------- PARTICLE CANVAS for hero ----------
  const galleryCanvas = document.getElementById('particleCanvasGallery');
  if (galleryCanvas && !window.galleryParticlesStarted) {
    window.galleryParticlesStarted = true;
    let ctx = galleryCanvas.getContext('2d');
    let particles = [];
    let w = window.innerWidth, h = window.innerHeight;
    class Particle { constructor(w,h){ this.x=Math.random()*w; this.y=Math.random()*h; this.size=Math.random()*2+0.5; this.speedX=(Math.random()-0.5)*0.6; this.speedY=(Math.random()-0.5)*0.4; this.opacity=Math.random()*0.5+0.2; } update(w,h){ this.x+=this.speedX; this.y+=this.speedY; if(this.x>w) this.x=0; if(this.x<0) this.x=w; if(this.y>h) this.y=0; if(this.y<0) this.y=h; } draw(ctx){ ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fillStyle=`rgba(214,0,0,${this.opacity})`; ctx.fill(); } }
    function init(){ particles=[]; for(let i=0;i<(w*h)/15000;i++) particles.push(new Particle(w,h)); }
    function animate(){ ctx.clearRect(0,0,w,h); particles.forEach(p=>{ p.update(w,h); p.draw(ctx); }); requestAnimationFrame(animate); }
    window.addEventListener('resize',()=>{ w=window.innerWidth; h=window.innerHeight; galleryCanvas.width=w; galleryCanvas.height=h; init(); });
    galleryCanvas.width=w; galleryCanvas.height=h; init(); animate();
  }
});