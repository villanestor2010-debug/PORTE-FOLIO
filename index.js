document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfolio réalisé par KREATECH");

    // 1. ANIMATION DES CARTES QUI MONTENT AU DÉFILEMENT (Section Activité)
    const cards = document.querySelectorAll(".reveal-card");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );
    cards.forEach((card) => observer.observe(card));

    // 2. GALERIE CARROUSEL (IMAGE DEVANT + GAUCHE / DROITE EN ARRIÈRE-PLAN)
    const slides = Array.from(document.querySelectorAll(".carousel-slide"));
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const captionEl = document.getElementById("carouselCaption");
    const dotsContainer = document.getElementById("carouselDots");

    let currentIndex = 0;

    // Création des points indicateurs
    slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", `Image ${idx + 1}`);
        dot.addEventListener("click", () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });
    const dots = Array.from(dotsContainer.querySelectorAll(".carousel-dot"));

    function updateCarousel() {
        const total = slides.length;
        const prevIndex = (currentIndex - 1 + total) % total;
        const nextIndex = (currentIndex + 1) % total;

        slides.forEach((slide, idx) => {
            slide.classList.remove("active", "prev", "next");
            if (idx === currentIndex) {
                slide.classList.add("active");
            } else if (idx === prevIndex) {
                slide.classList.add("prev");
            } else if (idx === nextIndex) {
                slide.classList.add("next");
            }
        });

        dots.forEach((dot, idx) => {
            dot.classList.toggle("active", idx === currentIndex);
        });

        captionEl.textContent = slides[currentIndex].dataset.caption || "";
    }

    function goToSlide(index) {
        const total = slides.length;
        currentIndex = (index + total) % total;
        updateCarousel();
    }

    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

    // Clic sur l'image de gauche/droite pour la ramener au centre, ou sur l'image centrale pour zoomer
    slides.forEach((slide, idx) => {
        slide.addEventListener("click", () => {
            if (idx === currentIndex) {
                openLightbox(currentIndex);
            } else {
                goToSlide(idx);
            }
        });
    });

    // 3. VISIONNEUSE ZOOM (LIGHTBOX)
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxText = document.getElementById("lightboxText");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    function openLightbox(index) {
        currentIndex = (index + slides.length) % slides.length;
        updateCarousel();
        const img = slides[currentIndex].querySelector("img");
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxImg.classList.remove("zoomed");
        lightboxText.textContent = slides[currentIndex].dataset.caption || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImg.classList.remove("zoomed");
    }

    // Clic sur l'image dans la modale pour zoomer / dézoomer à 145 %
    lightboxImg.addEventListener("click", (e) => {
        e.stopPropagation();
        lightboxImg.classList.toggle("zoomed");
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(currentIndex - 1);
    });

    lightboxNext.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(currentIndex + 1);
    });

    // Navigation au clavier (Flèches gauche/droite et Échap)
    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
            if (lightbox.classList.contains("open")) openLightbox(currentIndex - 1);
            else goToSlide(currentIndex - 1);
        } else if (e.key === "ArrowRight") {
            if (lightbox.classList.contains("open")) openLightbox(currentIndex + 1);
            else goToSlide(currentIndex + 1);
        } else if (e.key === "Escape" && lightbox.classList.contains("open")) {
            closeLightbox();
        }
    });

    updateCarousel();
});