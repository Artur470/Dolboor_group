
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


// FIXED HEADER — SCROLL EFFECT
const siteHeader = document.querySelector('.header');

if (siteHeader) {
    const updateHeader = () => {
        siteHeader.classList.toggle('scrolled', window.scrollY > 20);
    };

    updateHeader();

    window.addEventListener('scroll', updateHeader, {
        passive: true
    });
}