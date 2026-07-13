/**
 * Productions page – filterable grid, modal, slider, counters, trailers
 */
$(function() {
  'use strict';

  // ---------- PROJECT DATA (static for demo, can be extended) ----------
  const projects = [
    { id: 1, title: "মহারাণী", category: "film", genre: "Period Drama", year: "2024", duration: "142 min", poster: "https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=400", synopsis: "The untold story of a queen who defied empires.", director: "Arindam Sen", cast: "Jaya Ahsan, Ritwik Chakraborty" },
    { id: 2, title: "নীল তারা", category: "film", genre: "Romantic Fantasy", year: "2023", duration: "128 min", poster: "https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=400", synopsis: "A mystical love story transcends time.", director: "Sohini Roy", cast: "Parambrata, Ishaa Saha" },
    { id: 3, title: "অনন্ত আঁধার", category: "film", genre: "Thriller", year: "2024", duration: "135 min", poster: "https://images.pexels.com/photos/2204391/pexels-photo-2204391.jpeg?auto=compress&cs=tinysrgb&w=400", synopsis: "A mind-bending psychological journey.", director: "Ritwik Basu", cast: "Saswata, Swastika" },
    { id: 4, title: "মায়া বৃষ্টি", category: "series", genre: "Romantic Drama", year: "2025", duration: "6 eps", poster: "https://images.pexels.com/photos/3775565/pexels-photo-3775565.jpeg?auto=compress&cs=tinysrgb&w=400", synopsis: "Love in the time of rain.", director: "Debashish C.", cast: "Ritwick, Madhumita" },
    { id: 5, title: "অনুভব", category: "series", genre: "Emotional", year: "2024", duration: "8 eps", poster: "https://images.pexels.com/photos/3558631/pexels-photo-3558631.jpeg?auto=compress&cs=tinysrgb&w=400", synopsis: "Feelings beyond words.", director: "Moumita G.", cast: "Kaushik, Srabanti" },
    { id: 6, title: "রাত জাগা", category: "music", genre: "Music Video", year: "2024", duration: "4 min", poster: "https://images.pexels.com/photos/2618926/pexels-photo-2618926.jpeg?auto=compress&cs=tinysrgb&w=400", synopsis: "A soulful melody of night.", artist: "Anupam Roy" }
  ];

  function renderProjects(filter = "all") {
    const filtered = filter === "all" ? projects : projects.filter(p => p.category === filter);
    let html = '';
    filtered.forEach(proj => {
      html += `<div class="proj-card group bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-[#d60000] transition-all cursor-pointer" data-id="${proj.id}">
        <div class="h-64 overflow-hidden"><img src="${proj.poster}" class="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt="${proj.title}"></div>
        <div class="p-4"><h3 class="text-xl font-bold">${proj.title}</h3><p class="text-[#d60000] text-sm">${proj.genre} • ${proj.year}</p><button class="details-btn mt-3 text-sm border border-white/30 px-4 py-1 rounded-full hover:border-[#d60000] transition" data-project="${proj.id}">Details</button></div>
      </div>`;
    });
    $('#projectsGrid').html(html);
    attachDetailsEvents();
  }

  function attachDetailsEvents() {
    $('.details-btn').off('click').on('click', function(e) {
      e.stopPropagation();
      const id = $(this).data('project');
      const project = projects.find(p => p.id == id);
      if (project) showModal(project);
    });
    $('.proj-card').off('click').on('click', function() {
      const id = $(this).data('id');
      const project = projects.find(p => p.id == id);
      if (project) showModal(project);
    });
  }

  function showModal(project) {
    const modalHtml = `<div class="flex flex-col md:flex-row gap-6"><div class="md:w-1/3"><img src="${project.poster}" class="w-full rounded-xl"></div><div class="md:w-2/3 space-y-3"><h2 class="text-3xl font-bold">${project.title}</h2><p class="text-[#d60000]">${project.genre} | ${project.year} | ${project.duration}</p><p class="text-gray-300">${project.synopsis}</p><p><span class="font-semibold">Director:</span> ${project.director || 'TBA'}</p><p><span class="font-semibold">Cast:</span> ${project.cast || 'TBA'}</p><div class="flex gap-3 pt-4"><button class="trailer-modal-btn bg-[#d60000] px-6 py-2 rounded-full" data-video="https://www.youtube.com/embed/7J_9eCtnMlg?autoplay=1">Watch Trailer</button><button id="closeModalBtnInner" class="border border-white/30 px-6 py-2 rounded-full">Close</button></div></div></div>`;
    $('#modalContent').html(modalHtml);
    $('#projectModal').addClass('flex').removeClass('hidden');
    $('body').css('overflow', 'hidden');
    $('#closeModalBtn, #closeModalBtnInner').off('click').on('click', () => {
      $('#projectModal').removeClass('flex').addClass('hidden');
      $('body').css('overflow', 'auto');
    });
    $('.trailer-modal-btn').off('click').on('click', function() {
      const videoUrl = $(this).data('video');
      $('#trailerIframe').attr('src', videoUrl);
      $('#trailerModal').addClass('flex').removeClass('hidden');
    });
  }

  // Filter buttons
  $('.filter-btn').on('click', function() {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');
    renderProjects(filter);
  });

  renderProjects('all');

  // ---------- LATEST RELEASES SLIDER (horizontal) ----------
  const latest = [
    { title: "মায়া বৃষ্টি", year: "2025", poster: "https://images.pexels.com/photos/3775565/pexels-photo-3775565.jpeg?auto=compress&cs=tinysrgb&w=300" },
    { title: "অনুভব", year: "2024", poster: "https://images.pexels.com/photos/3558631/pexels-photo-3558631.jpeg?auto=compress&cs=tinysrgb&w=300" },
    { title: "মহারাণী", year: "2024", poster: "https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=300" },
    { title: "রাত জাগা", year: "2024", poster: "https://images.pexels.com/photos/2618926/pexels-photo-2618926.jpeg?auto=compress&cs=tinysrgb&w=300" }
  ];
  let sliderHtml = '';
  latest.forEach(l => {
    sliderHtml += `<div class="slider-item snap-start"><img src="${l.poster}" class="w-full h-80 object-cover rounded-xl"><p class="mt-2 font-bold">${l.title}</p><p class="text-sm text-gray-400">${l.year}</p></div>`;
  });
  $('#latestSlider').html(sliderHtml);
  const slider = $('#latestSlider')[0];
  $('.slider-next').on('click', () => { slider.scrollBy({ left: 320, behavior: 'smooth' }); });
  $('.slider-prev').on('click', () => { slider.scrollBy({ left: -320, behavior: 'smooth' }); });

  // ---------- AWARDS COUNTERS ----------
  function startAwardCounters() {
    $('.counter-award').each(function() {
      const $this = $(this);
      const target = parseInt($this.data('target'));
      let count = 0;
      const interval = setInterval(() => {
        if (count < target) { count++; $this.text(count); }
        else clearInterval(interval);
      }, 30);
    });
  }
  const awardSection = $('.award-card').first().closest('section');
  if (awardSection.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { startAwardCounters(); observer.unobserve(entry.target); } });
    }, { threshold: 0.5 });
    observer.observe(awardSection[0]);
  }

  // ---------- TRAILER MODAL (from buttons) ----------
  $('.trailer-btn').on('click', function() {
    const videoUrl = $(this).data('video');
    $('#trailerIframe').attr('src', videoUrl);
    $('#trailerModal').addClass('flex').removeClass('hidden');
  });
  $('#closeTrailerModal, #trailerModal').on('click', function(e) {
    if (e.target === this) {
      $('#trailerIframe').attr('src', '');
      $('#trailerModal').removeClass('flex').addClass('hidden');
    }
  });

  // ---------- BEHIND THE SCENES LIGHTBOX (simple) ----------
  $('.bts-img').on('click', function() {
    const src = $(this).attr('src');
    const lightbox = `<div id="btsLightbox" class="fixed inset-0 z-[300] bg-black/95 flex items-center justify-center"><img src="${src}" class="max-w-[90%] max-h-[90%] rounded-xl"><button id="closeBts" class="absolute top-8 right-8 text-white text-4xl"><i class="fas fa-times-circle"></i></button></div>`;
    $('body').append(lightbox);
    $('#closeBts, #btsLightbox').on('click', function(e) { if (e.target === this) $('#btsLightbox').remove(); });
  });

  // ---------- SCROLL REVEAL ----------
  const revealElements = document.querySelectorAll('.featured-project, .proj-card, .award-card, .journey-step, .slider-item');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); revealObserver.unobserve(entry.target); } });
  }, { threshold: 0.2 });
  revealElements.forEach(el => revealObserver.observe(el));
  $('.featured-project, .proj-card, .award-card, .journey-step, .slider-item').addClass('reveal-fade');

  // ---------- PARTICLE CANVAS for hero ----------
  const prodCanvas = document.getElementById('particleCanvasProd');
  if (prodCanvas && !window.prodParticlesStarted) {
    window.prodParticlesStarted = true;
    let ctx = prodCanvas.getContext('2d');
    let particles = [];
    let w = window.innerWidth, h = window.innerHeight;
    class Particle { constructor(w,h){ this.x=Math.random()*w; this.y=Math.random()*h; this.size=Math.random()*2+0.5; this.speedX=(Math.random()-0.5)*0.6; this.speedY=(Math.random()-0.5)*0.4; this.opacity=Math.random()*0.5+0.2; } update(w,h){ this.x+=this.speedX; this.y+=this.speedY; if(this.x>w) this.x=0; if(this.x<0) this.x=w; if(this.y>h) this.y=0; if(this.y<0) this.y=h; } draw(ctx){ ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fillStyle=`rgba(214,0,0,${this.opacity})`; ctx.fill(); } }
    function init(){ particles=[]; for(let i=0;i<(w*h)/15000;i++) particles.push(new Particle(w,h)); }
    function animate(){ ctx.clearRect(0,0,w,h); particles.forEach(p=>{ p.update(w,h); p.draw(ctx); }); requestAnimationFrame(animate); }
    window.addEventListener('resize',()=>{ w=window.innerWidth; h=window.innerHeight; prodCanvas.width=w; prodCanvas.height=h; init(); });
    prodCanvas.width=w; prodCanvas.height=h; init(); animate();
  }
});