$(document).ready(function() {
    // ----- 1. TRAILER MODAL (Enhanced) -----
    const $modal = $('#productionVideoModal');
    const $iframe = $('#productionTrailerIframe');
    const $closeBtn = $('#closeProductionModal');
    let bodyScrollTop = 0;

    function closeModal() {
        $modal.addClass('hidden').css('display', 'none');
        $iframe.attr('src', '');
        // restore body scroll
        $('body').css('overflow', '');
    }
    function openModal(src) {
        bodyScrollTop = $(window).scrollTop();
        $('body').css('overflow', 'hidden');
        $iframe.attr('src', src);
        $modal.removeClass('hidden').css('display', 'flex');
    }

    $closeBtn.on('click', closeModal);
    $modal.on('click', function(e) { if (e.target === this) closeModal(); });
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' && $modal.is(':visible')) {
            closeModal();
        }
    });

    $(document).on('click', '.watch-trailer-btn', function(e) {
        e.preventDefault();
        const trailerUrl = $(this).data('trailer');
        if (trailerUrl) openModal(trailerUrl);
        else alert('Trailer not available.');
    });

    // ----- 2. HORIZONTAL SCROLL + DOTS + KEYBOARD -----
    const $scrollContainer = $('#productionsScrollContainer');
    const $leftBtn = $('#scrollLeftBtn');
    const $rightBtn = $('#scrollRightBtn');
    const $dotsContainer = $('#scrollDots');
    let cardCount = 0;
    let step = 0;

    function getCards() {
        return $scrollContainer.find('.production-card');
    }

    function updateDots() {
        const cards = getCards();
        if (cards.length === 0) return;
        const containerLeft = $scrollContainer.scrollLeft();
        let activeIndex = 0;
        let minDistance = Infinity;
        cards.each(function(idx) {
            const offsetLeft = $(this).offset().left - $scrollContainer.offset().left;
            const distance = Math.abs(offsetLeft);
            if (distance < minDistance) {
                minDistance = distance;
                activeIndex = idx;
            }
        });
        $dotsContainer.find('.dot-indicator').removeClass('active');
        $dotsContainer.find(`.dot-indicator[data-index="${activeIndex}"]`).addClass('active');
    }

    function initDots() {
        const cards = getCards();
        cardCount = cards.length;
        if (cardCount === 0) return;
        $dotsContainer.empty();
        for (let i = 0; i < cardCount; i++) {
            const dot = $('<div class="dot-indicator"></div>').attr('data-index', i);
            dot.on('click', function() {
                const targetCard = cards.eq(i);
                if (targetCard.length) {
                    const scrollLeft = targetCard[0].offsetLeft;
                    $scrollContainer.animate({ scrollLeft: scrollLeft }, 300, 'swing', function() {
                        updateDots();
                        updateButtonsState();
                    });
                }
            });
            $dotsContainer.append(dot);
        }
        updateDots();
    }

    function getScrollStep() {
        const firstCard = getCards().first();
        if (!firstCard.length) return 320;
        const cardWidth = firstCard.outerWidth(true);
        const gap = parseFloat($scrollContainer.css('gap')) || 24;
        return cardWidth + gap;
    }

    function updateButtonsState() {
        const scrollLeft = $scrollContainer.scrollLeft();
        const maxScroll = $scrollContainer[0].scrollWidth - $scrollContainer[0].clientWidth;
        $leftBtn.prop('disabled', scrollLeft <= 5);
        $rightBtn.prop('disabled', maxScroll - scrollLeft <= 5);
    }

    function performScroll(direction) {
        let stepVal = getScrollStep();
        let newScrollLeft = $scrollContainer.scrollLeft();
        if (direction === 'left') newScrollLeft -= stepVal;
        else newScrollLeft += stepVal;
        const maxScroll = $scrollContainer[0].scrollWidth - $scrollContainer[0].clientWidth;
        newScrollLeft = Math.max(0, Math.min(newScrollLeft, maxScroll));
        $scrollContainer.animate({ scrollLeft: newScrollLeft }, 300, 'swing', function() {
            updateDots();
            updateButtonsState();
        });
    }

    $leftBtn.on('click', () => performScroll('left'));
    $rightBtn.on('click', () => performScroll('right'));

    $scrollContainer.on('scroll', function() {
        updateButtonsState();
        updateDots();
    });

    // Keyboard left/right arrows (only if not typing in input)
    $(document).on('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.key === 'ArrowLeft') {
            performScroll('left');
            e.preventDefault();
        } else if (e.key === 'ArrowRight') {
            performScroll('right');
            e.preventDefault();
        }
    });

    // Initial setup
    function init() {
        initDots();
        updateButtonsState();
        // if no overflow, disable arrows
        const hasOverflow = $scrollContainer[0].scrollWidth > $scrollContainer[0].clientWidth + 2;
        if (!hasOverflow) {
            $leftBtn.prop('disabled', true);
            $rightBtn.prop('disabled', true);
        }
    }

    // Wait for images and resize events
    $(window).on('load resize', function() {
        setTimeout(() => {
            initDots();
            updateButtonsState();
        }, 100);
    });
    init();
});