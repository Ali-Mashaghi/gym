document.addEventListener('DOMContentLoaded', () => {
    /* --- 1. HERO SCROLL ANIMATION --- */
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const context = canvas.getContext('2d');
    const scrollContainer = document.querySelector('.hero-scroll-container');

    // frameUrls is populated in index.html via Django template tags
    const images = [];
    const frameCount = frameUrls.length;

    let loadedCount = 0;
    let currentFrame = 0;

    // Canvas sizing
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        renderFrame(currentFrame);
    }

    // Preload images
    function preloadImages() {
        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = frameUrls[i];
            img.onload = () => {
                loadedCount++;
                if (i === 0) {
                    // Draw first frame immediately to prevent blank flash
                    renderFrame(0);
                }
            };
            images.push(img);
        }
    }

    function renderFrame(index) {
        if (!images[index] || !images[index].complete) return;

        const img = images[index];
        const canvasAspect = canvas.width / canvas.height;
        const imgAspect = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        // "Cover" behavior for canvas
        if (canvasAspect > imgAspect) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgAspect;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            drawHeight = canvas.height;
            drawWidth = canvas.height * imgAspect;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }

    // Update frame based on scroll
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const maxScroll = window.innerHeight; // Play full animation while hero scrolls out
        const scrollFraction = scrollTop / maxScroll;

        // Clamp and calculate frame index
        const frameIndex = Math.min(
            frameCount - 1,
            Math.max(0, Math.floor(scrollFraction * frameCount))
        );

        if (frameIndex !== currentFrame && frameIndex >= 0) {
            currentFrame = frameIndex;
            requestAnimationFrame(() => renderFrame(currentFrame));
        }

        // Handle overlay opacity (fade out text as user scrolls down)
        const overlay = document.querySelector('.hero-overlay');
        const opacity = 1 - (scrollFraction * 2); // Fades out by 50% scroll
        overlay.style.opacity = Math.max(0, opacity);
    });

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    preloadImages();

    /* --- 2. SCROLL REVEAL ANIMATIONS --- */
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); // Keep observing if you want repeat animations
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    /* --- 3. MOBILE MENU TOGGLE --- */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active'); // Added to trigger hamburger animation
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    /* --- 4. NAVBAR SCROLL EFFECT --- */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.background = 'rgba(8, 8, 8, 0.95)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.background = 'rgba(8, 8, 8, 0.8)';
        }
    });
});
