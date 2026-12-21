
const menuToggle = document.getElementById('menuToggle');
const navigation = document.querySelector('.navigation');

// MOBILE MENU
if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
        navigation.classList.toggle('open');
    });

    document.querySelectorAll('.navigation a').forEach(link => {
        link.addEventListener('click', () => {
            navigation.classList.remove('open');
        });
    });
}


// HERO VIDEO
const video = document.getElementById('heroVideo');

if (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    video.removeAttribute('controls');

    const startVideo = async () => {
        try {
            await video.play();
            console.log('Hero video started');
        } catch (error) {
            console.warn('Hero video could not autoplay:', error.name, error.message);
        }
    };

    video.addEventListener('loadeddata', startVideo, { once: true });
    startVideo();
}

// SMART HEADER
const siteHeader = document.querySelector('.header');
const headerNavigation = document.querySelector('.navigation');

if (siteHeader) {
    let lastScrollY = window.scrollY;

    const updateHeader = () => {
        const currentScrollY = Math.max(window.scrollY, 0);
        const menuIsOpen = headerNavigation?.classList.contains('open');

        if (currentScrollY <= 20) {
            siteHeader.classList.remove('scrolled', 'header-hidden');
            lastScrollY = currentScrollY;
            return;
        }

        siteHeader.classList.add('scrolled');

        if (menuIsOpen) {
            siteHeader.classList.remove('header-hidden');
        } else if (
            currentScrollY > lastScrollY + 8 &&
            currentScrollY > 140
        ) {
            siteHeader.classList.add('header-hidden');
        } else if (currentScrollY < lastScrollY - 8) {
            siteHeader.classList.remove('header-hidden');
        }

        lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', updateHeader, {
        passive: true
    });

    updateHeader();
}