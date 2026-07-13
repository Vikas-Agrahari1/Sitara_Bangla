// sitaraBangla.js – OTT Hub Logic

$(document).ready(function() {
  // ---------- CONTENT DATABASE ----------
  const contentDB = [
    { id: 1, title: "মহারাণী", poster: "images/maharani.webp", genre: "Drama • Period", year: "2024", category: "movie", description: "ঐতিহাসিক নাটক। এক রানীর উত্থান ও পতনের গল্প।", trailer: "https://www.youtube.com/embed/7J_9eCtnMlg?autoplay=1", rating: 4.8 },
    { id: 2, title: "অনন্ত আঁধার", poster: "images/annantv.webp", genre: "Thriller • Suspense", year: "2025", category: "webseries", description: "মনস্তাত্ত্বিক থ্রিলার। অন্ধকারের গলিতে ঘাপটি মারা সত্য।", trailer: "https://www.youtube.com/embed/6v2L2UGZJAM?autoplay=1", rating: 4.5 },
    { id: 3, title: "নীল তারা", poster: "images/niltara.webp", genre: "Romantic • Fantasy", year: "2024", category: "movie", description: "স্বপ্ন আর বাস্তবের সেতুবন্ধন।", trailer: "https://www.youtube.com/embed/1V_xRb0x9aw?autoplay=1", rating: 4.6 },
    { id: 4, title: "মায়া বৃষ্টি", poster: "images/mayabristi.webp", genre: "Musical • Drama", year: "2024", category: "musicvideo", description: "বৃষ্টি আর ভালোবাসার গান।", trailer: "https://www.youtube.com/embed/7J_9eCtnMlg?autoplay=1", rating: 4.2 },
    { id: 5, title: "অনুভব", poster: "images/anubhut.webp", genre: "Romantic", year: "2023", category: "shortfilm", description: "অনুভূতির গল্প।", trailer: "", rating: 4.0 },
    { id: 6, title: "দ্য মেকিং অফ মহারাণী", poster: "images/display.webp", genre: "BTS", year: "2024", category: "bts", description: "পর্দার আড়ালের গল্প।", trailer: "", rating: 4.3 },
    { id: 7, title: "অনিক সাহার সাক্ষাৎকার", poster: "images/annanth.webp", genre: "Interview", year: "2025", category: "interview", description: "পরিচালকের চিন্তাধারা।", trailer: "", rating: 4.1 },
    { id: 8, title: "মহারাণী সিজন ২", poster: "images/maharani.webp", genre: "Drama", year: "2025", category: "upcoming", description: "আসন্ন সিজন।", trailer: "", rating: 0, comingDate: "Dec 2025" },
    { id: 9, title: "অনন্ত আঁধার ২", poster: "images/annantv.webp", genre: "Thriller", year: "2026", category: "upcoming", description: "চরম রোমাঞ্চ।", trailer: "", comingDate: "Jan 2026" }
  ];

  // Extra for rows
  const popularItems = [contentDB[0], contentDB[1], contentDB[2], contentDB[0], contentDB[1]];
  const recentItems = [contentDB[3], contentDB[4], contentDB[5], contentDB[6], contentDB[7]];
  const awardItems = [contentDB[0], contentDB[2], contentDB[3]];
  const btsItems = [contentDB[5], { id: 10, title: "Studio Tour", poster: "images/display.webp", genre: "BTS" }, { id: 11, title: "Actor Diaries", poster: "images/maharani.webp", genre: "BTS" }];

  let currentFilter = "all";

  // Render card HTML function
  function renderCard(item, isHorizontal = false) {
    return `
      <div class="content-card group relative ${isHorizontal ? 'w-48 flex-shrink-0' : ''}" data-id="${item.id}">
        <div class="relative overflow-hidden">
          <img src="${item.poster}" alt="${item.title}" class="w-full ${isHorizontal ? 'h-64' : 'h-80'} object-cover">
          <div class="card-badge">${item.category.toUpperCase()}</div>
        </div>
        <div class="p-3">
          <h3 class="font-semibold text-sm truncate">${item.title}</h3>
          <p class="text-xs text-gray-400">${item.genre || ''} • ${item.year || ''}</p>
          <div class="flex items-center mt-1"><i class="fas fa-star text-yellow-500 text-xs mr-1"></i><span class="text-xs">${item.rating || 'N/A'}</span></div>
        </div>
      </div>
    `;
  }

  // Render main grid
  function renderGrid() {
    const filtered = currentFilter === "all" ? contentDB : contentDB.filter(c => c.category === currentFilter);
    const grid = $("#contentGrid");
    grid.empty();
    if (filtered.length === 0) {
      $("#noResultsMsg").removeClass("hidden");
      return;
    }
    $("#noResultsMsg").addClass("hidden");
    filtered.forEach(item => { grid.append(renderCard(item, false)); });
    attachCardClick();
  }

  // Render horizontal rows
  function renderRows() {
    const popularRow = $("#popularRow"); popularRow.empty();
    popularItems.forEach(item => popularRow.append(renderCard(item, true)));
    const recentRow = $("#recentRow"); recentRow.empty();
    recentItems.forEach(item => recentRow.append(renderCard(item, true)));
    const awardRow = $("#awardRow"); awardRow.empty();
    awardItems.forEach(item => awardRow.append(renderCard(item, true)));
    attachCardClick();
  }

  // Render coming soon
  function renderComingSoon() {
    const upcoming = contentDB.filter(c => c.category === "upcoming");
    const container = $("#comingSoonGrid");
    container.empty();
    upcoming.forEach(item => {
      container.append(`
        <div class="glass-panel rounded-2xl overflow-hidden border border-white/10">
          <img src="${item.poster}" class="w-full h-64 object-cover">
          <div class="p-5">
            <h3 class="text-xl font-bold">${item.title}</h3>
            <p class="text-gray-400 text-sm">${item.genre} • ${item.comingDate}</p>
            <button class="mt-3 text-[#d60000] text-sm font-semibold notifyme" data-title="${item.title}">Notify Me <i class="fas fa-bell"></i></button>
          </div>
        </div>
      `);
    });
    $(".notifyme").click(function() { alert(`We'll notify you about ${$(this).data("title")}`); });
  }

  // Render BTS slider
  function renderBTS() {
    const slider = $("#btsSlider");
    slider.empty();
    btsItems.forEach(item => {
      slider.append(`
        <div class="flex-shrink-0 w-72 rounded-xl overflow-hidden group cursor-pointer">
          <img src="${item.poster}" class="w-full h-48 object-cover transition duration-500 group-hover:scale-105">
          <div class="p-3 bg-black/60"><p class="text-sm font-semibold">${item.title}</p><p class="text-xs text-gray-400">${item.genre}</p></div>
        </div>
      `);
    });
  }

  // Hero Slider
  let slideIndex = 0;
  let slides = [
    { title: "মহারাণী", desc: "এক রানীর অমর গল্প", genre: "Drama • Period", poster: "images/s1.png", link: "#" },
    { title: "অনন্ত আঁধার", desc: "অন্ধকারের গলিতে সত্য", genre: "Thriller • Web Series", poster: "images/s2.png", link: "#" },
    { title: "নীল তারা", desc: "স্বপ্ন আর বাস্তবের সেতু", genre: "Romantic • Fantasy", poster: "images/s3.png", link: "#" }
  ];
  function buildSlider() {
    const track = $(".slider-track");
    track.empty();
    slides.forEach((slide, idx) => {
      track.append(`
        <div class="slide" style="background-image: url('${slide.poster}'); background-size: cover; background-position: center;">
          <div class="slide-content">
            <h2 class="text-3xl md:text-5xl font-['Cormorant_Garamond'] font-bold">${slide.title}</h2>
            <p class="text-sm md:text-base text-gray-200">${slide.genre}</p>
            <button class="mt-3 bg-[#d60000] px-4 py-2 rounded-full text-xs md:text-sm watch-slide" data-link="${slide.link}">Watch Trailer</button>
          </div>
        </div>
      `);
    });
    updateSlider();
    $(".watch-slide").click(function() { openVideoModal("https://www.youtube.com/embed/7J_9eCtnMlg?autoplay=1"); });
  }
  function updateSlider() { $(".slider-track").css("transform", `translateX(-${slideIndex * 100}%)`); updateDots(); }
  function updateDots() { let dots = ""; slides.forEach((_, i) => { dots += `<div class="w-2 h-2 rounded-full ${i===slideIndex ? 'bg-[#d60000]' : 'bg-white/50'} cursor-pointer transition-all dot-${i}"></div>`; }); $(".slider-dots").html(dots); $(".slider-dots div").click(function() { slideIndex = parseInt($(this).attr("class").split("-")[1]); updateSlider(); }); }
  function nextSlide() { slideIndex = (slideIndex + 1) % slides.length; updateSlider(); }
  function prevSlide() { slideIndex = (slideIndex - 1 + slides.length) % slides.length; updateSlider(); }
  $(".slider-next").click(nextSlide); $(".slider-prev").click(prevSlide); setInterval(nextSlide, 5000);

  // Modal functions
  function openModal(item) {
    $("#modalPoster").attr("src", item.poster);
    $("#modalTitle").text(item.title);
    $("#modalGenre").text(item.genre || "");
    $("#modalYear").text(item.year || "");
    $("#modalCategory").html(`<i class="fas fa-tag text-[#d60000] mr-1"></i> ${item.category.toUpperCase()}`);
    $("#modalDesc").text(item.description || "No description available.");
    $("#modalTrailerBtn").data("trailer", item.trailer);
    $("#contentModal").removeClass("hidden").addClass("flex").css("opacity", "1").find(".relative").removeClass("scale-95").addClass("scale-100");
  }
  function openVideoModal(url) { if(url) { $("#trailerIframe").attr("src", url); $("#videoModal").removeClass("hidden").addClass("flex").css("opacity", "1"); } else alert("Trailer not available yet."); }
  function attachCardClick() { $(".content-card").click(function() { const id = $(this).data("id"); const item = contentDB.find(c => c.id == id); if(item) openModal(item); }); }

  // Filter handler
  $(".filter-btn").click(function() {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    currentFilter = $(this).data("filter");
    renderGrid();
  });
  $("#modalTrailerBtn").click(function() { openVideoModal($(this).data("trailer")); });
  $("#closeModal, #contentModal").click(function(e) { if(e.target === this || $(e.target).hasClass("fa-times-circle")) $("#contentModal").fadeOut(300).addClass("hidden"); });
  $("#closeVideoModal, #videoModal").click(function(e) { if(e.target === this || $(e.target).hasClass("fa-times-circle")) { $("#videoModal").fadeOut(300).addClass("hidden"); $("#trailerIframe").attr("src",""); } });
  $("#exploreAllBtn").click(() => { $(".filter-btn[data-filter='all']").click(); $('html,body').animate({ scrollTop: $("#contentGrid").offset().top - 100 }, 800); });

  // Lenis smooth scroll + GSAP
  const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  gsap.registerPlugin(ScrollTrigger);
  gsap.fromTo(".row-section", { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.2, scrollTrigger: { trigger: ".row-section", start: "top 85%", toggleActions: "play none none reverse" } });

  // Preloader
  setTimeout(() => $("#preloader").fadeOut(700), 1000);

  // Load navbar & footer
  // $.when($("#navbar-placeholder").load("navbar.html"), $("#footer-placeholder").load("footer.html")).done(() => {
  //   $('.nav-link[data-page="sitaraBangla"]').addClass('active');
  //   $('.mobile-link[href="sitaraBangla.html"]').addClass('active');
  // });

  // Initialize all
  buildSlider();
  renderGrid();
  renderRows();
  renderComingSoon();
  renderBTS();
  $(window).scroll(() => { if($(this).scrollTop()>300) $("#backToTop").fadeIn(); else $("#backToTop").fadeOut(); });
  $("#backToTop").click(() => lenis.scrollTo(0));
  $(document).on("mousemove", (e) => $("#cursor-glow").css({ left: e.clientX-200, top: e.clientY-200 }));

  // Horizontal scroll buttons for BTS
  const btsContainer = document.getElementById("btsSlider");
  $(".bts-prev").click(() => btsContainer.scrollBy({ left: -300, behavior: "smooth" }));
  $(".bts-next").click(() => btsContainer.scrollBy({ left: 300, behavior: "smooth" }));
});