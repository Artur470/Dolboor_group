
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
}// HERO BACKGROUND VIDEO
const video = document.getElementById('heroVideo');

if (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    const playVideo = () => {
        if (video.paused) {
            video.play().catch(error => {
                console.warn('Hero autoplay unavailable:', error.name);
            });
        }
    };

    video.addEventListener('loadeddata', playVideo);
    video.addEventListener('canplay', playVideo);

    playVideo();
}