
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

// HERO VIDEO — AUTOPLAY
const video = document.getElementById('heroVideo');

if (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    function startHeroVideo() {
        if (!video.paused) return;

        video.play().catch(error => {
            console.log('Video autoplay blocked:', error);
        });
    }

    video.addEventListener('loadeddata', startHeroVideo);
    video.addEventListener('canplay', startHeroVideo);

    window.addEventListener('pageshow', startHeroVideo);

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            startHeroVideo();
        }
    });

    document.addEventListener('touchstart', startHeroVideo, { once: true });
    document.addEventListener('click', startHeroVideo, { once: true });

    startHeroVideo();
}
