document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('/api/apartment-data');
        if (!response.ok) {
            throw new Error(`Hálózati hiba: ${response.status}`);
        }
        const data = await response.json();

        // --- FŐ SLIDER BEÁLLÍTÁSA ---
        const heroSliderWrapper = document.getElementById('hero-slider-wrapper');
        data.heroImages.forEach(src => {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            slide.innerHTML = `<img src="${src}" alt="Apartman kép">`;
            heroSliderWrapper.appendChild(slide);
        });

        // Fő Swiper inicializálása
        const heroSwiper = new Swiper('.hero-slider', {
            loop: true,
            allowTouchMove: false,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
        
        // --- GALÉRIA SLIDER ÉS LIGHTGALLERY BEÁLLÍTÁSA ---
        const galleryContainer = document.getElementById('gallery-container');
        data.galleryImages.forEach(src => {
            const gallerySlide = document.createElement('div');
            gallerySlide.className = 'swiper-slide';
            gallerySlide.innerHTML = `<a href="${src}"><img src="${src}" alt="Galéria kép"></a>`;
            galleryContainer.appendChild(gallerySlide);
        });

        // Galéria Swiper inicializálása
        const gallerySwiper = new Swiper('.gallery-slider', {
            slidesPerView: 'auto',
            spaceBetween: 15,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });

        // LightGallery (nagyítható képek) inicializálása
        lightGallery(galleryContainer, {
            selector: 'a',
            download: false
        });

        // --- TÖBBI SZEKCIÓ FELTÖLTÉSE ---
        document.getElementById('hero-title').textContent = data.heroTitle;
        document.getElementById('hero-subtitle').textContent = data.heroSubtitle;
        document.getElementById('about-title').textContent = data.aboutTitle;
        document.getElementById('about-text').textContent = data.aboutText;
        
        const amenitiesGrid = document.getElementById('amenities-grid');
        amenitiesGrid.innerHTML = '';
        data.amenities.forEach(item => {
            amenitiesGrid.innerHTML += `<div class="amenity-item"><span>${item.icon}</span><h3>${item.title}</h3><p>${item.description}</p></div>`;
        });

        if (data.attractions && data.attractions.length > 0) {
            const attractionsList = document.getElementById('attractions-list');
            attractionsList.innerHTML = '';
            data.attractions.forEach(item => {
                attractionsList.innerHTML += `<div class="attraction-item"><h3>${item.name}</h3><p>${item.distance}</p></div>`;
            });
        }

        if (data.testimonials && data.testimonials.length > 0) {
            const testimonialsContainer = document.getElementById('testimonials-container');
            testimonialsContainer.innerHTML = '';
            data.testimonials.forEach(item => {
                testimonialsContainer.innerHTML += `<div class="testimonial-card"><p>"${item.quote}"</p><div class="author">${item.author}</div></div>`;
            });
        }

    } catch (error) {
        document.body.innerHTML = `<h1>Hiba a weboldal betöltése közben.</h1><p>Ellenőrizze a böngésző és a szerver konzolját a részletekért.</p><p>Hiba oka: ${error.message}</p>`;
        console.error('Hiba az adatok betöltésekor:', error);
    }
});