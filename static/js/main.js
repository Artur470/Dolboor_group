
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
// HERO VIDEO — SITE PLAYBACK CONTROL
const video = document.getElementById('heroVideo');

if (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.setAttribute('autoplay', '');

    const startVideo = async () => {
        if (!video.paused) return;

        try {
            await video.play();
        } catch (error) {
            console.warn('Hero video autoplay blocked:', error.name);
        }
    };

    video.addEventListener('loadeddata', startVideo);
    video.addEventListener('canplay', startVideo);

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            startVideo();
        }
    });

    startVideo();
}
