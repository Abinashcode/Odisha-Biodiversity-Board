document.addEventListener('DOMContentLoaded', function () {
    // Image slides for the IDB gallery.
    const slides = [
        { src: 'assets/idb2026/01.jpg', alt: 'International Day for Biological Diversity celebration image 1' },
        { src: 'assets/idb2026/02.jpg', alt: 'International Day for Biological Diversity celebration image 2' },
        { src: 'assets/idb2026/03.jpg', alt: 'International Day for Biological Diversity celebration image 3' },
        { src: 'assets/idb2026/04.jpg', alt: 'International Day for Biological Diversity celebration image 4' },
        { src: 'assets/idb2026/05.jpg', alt: 'International Day for Biological Diversity celebration image 5' },
        { src: 'assets/idb2026/06.jpg', alt: 'International Day for Biological Diversity celebration image 6' },
        { src: 'assets/idb2026/07.jpg', alt: 'International Day for Biological Diversity celebration image 7' },
         { src: 'assets/idb2026/08.jpg', alt: 'International Day for Biological Diversity celebration image 8' },
          { src: 'assets/idb2026/09.jpg', alt: 'International Day for Biological Diversity celebration image 9' },
          { src: 'assets/idb2026/10.jpg', alt: 'International Day for Biological Diversity celebration image 10' },
          { src: 'assets/idb2026/11.jpg', alt: 'International Day for Biological Diversity celebration image 11' },
          { src: 'assets/idb2026/12.jpg', alt: 'International Day for Biological Diversity celebration image 12' }
       
    ];

    const gallerySection = document.querySelector('.idb-year-gallery-section');
    const mainImage = document.querySelector('.idb-gallery-main-image');
    const prevButton = document.querySelector('.idb-gallery-prev');
    const nextButton = document.querySelector('.idb-gallery-next');
    const dotContainer = document.querySelector('.idb-gallery-dots');
    const thumbContainer = document.querySelector('.idb-gallery-thumbnails');
    let currentIndex = 0;
    let autoSlideTimer = null;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let isPointerActive = false;

    if (!gallerySection || !mainImage || !prevButton || !nextButton || !dotContainer || !thumbContainer) {
        return;
    }

    const dots = [];
    const thumbnails = [];

    slides.forEach((slide, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'idb-gallery-dot';
        dot.setAttribute('aria-label', `Show slide ${index + 1}`);
        dot.dataset.index = index;
        dot.addEventListener('click', () => updateGallery(index));
        dotContainer.appendChild(dot);
        dots.push(dot);

        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = 'idb-gallery-thumb';
        thumb.setAttribute('aria-label', `Select slide ${index + 1}`);
        thumb.dataset.index = index;
        thumb.innerHTML = `<img src="${slide.src}" alt="${slide.alt}">`;
        thumb.addEventListener('click', () => updateGallery(index));
        thumbContainer.appendChild(thumb);
        thumbnails.push(thumb);
    });

    function resetAutoSlide() {
        clearInterval(autoSlideTimer);
        autoSlideTimer = setInterval(() => {
            updateGallery(currentIndex + 1);
        }, 8000);
    }

    // Single source of truth: update active image, dot, thumbnail, and scroll state.
    function updateGallery(index) {
        const newIndex = ((index % slides.length) + slides.length) % slides.length;
        currentIndex = newIndex;

        const slide = slides[currentIndex];
        if (!slide) return;

        mainImage.classList.add('is-transitioning');
        window.setTimeout(() => {
            mainImage.src = slide.src;
            mainImage.alt = slide.alt;
            mainImage.classList.remove('is-transitioning');
        }, 120);

        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle('active', dotIndex === currentIndex);
        });

        thumbnails.forEach((thumb, thumbIndex) => {
            thumb.classList.toggle('active', thumbIndex === currentIndex);
        });

        // if (thumbnails[currentIndex]) {
        //     thumbnails[currentIndex].scrollIntoView({
        //         behavior: 'smooth',
        //         inline: 'center',
        //         block: 'nearest'
        //     });
        // }

        resetAutoSlide();
    }

    prevButton.addEventListener('click', () => updateGallery(currentIndex - 1));
    nextButton.addEventListener('click', () => updateGallery(currentIndex + 1));

    window.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            updateGallery(currentIndex - 1);
        }
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            updateGallery(currentIndex + 1);
        }
    });

    gallerySection.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) {
            return;
        }
        isPointerActive = true;
        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
    });

    gallerySection.addEventListener('pointerup', (event) => {
        if (!isPointerActive) {
            return;
        }
        isPointerActive = false;
        const deltaX = event.clientX - pointerStartX;
        const deltaY = event.clientY - pointerStartY;
        if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
            if (deltaX < 0) {
                updateGallery(currentIndex + 1);
            } else {
                updateGallery(currentIndex - 1);
            }
        }
    });

    gallerySection.addEventListener('pointercancel', () => {
        isPointerActive = false;
    });

    // Initialize gallery state once.
    updateGallery(0);
});
