
const menuToggle = document.getElementById('menuToggle');
const navigation = document.querySelector('.navigation');

menuToggle.addEventListener('click', () => {
    navigation.classList.toggle('open');
});

document.querySelectorAll('.navigation a').forEach(link => {
    link.addEventListener('click', () => {
        navigation.classList.remove('open');
    });
});


// HERO VIDEO — надежный запуск на мобильных устройствах
document.addEventListener("DOMContentLoaded", function () {
    const video = document.getElementById("heroVideo");

    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    function startHeroVideo() {
        if (!video.paused) return;

        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.catch(() => {
                console.log("Автовоспроизведение ожидает разрешения браузера");
            });
        }
    }

    video.addEventListener("loadedmetadata", startHeroVideo);
    video.addEventListener("canplay", startHeroVideo);

    window.addEventListener("pageshow", startHeroVideo);

    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) {
            startHeroVideo();
        }
    });

    // Повторная попытка после первого касания
    document.addEventListener("touchstart", startHeroVideo, { once: true });
    document.addEventListener("click", startHeroVideo, { once: true });

    startHeroVideo();
});