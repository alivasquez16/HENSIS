const video = document.getElementById('teaser-video');
const btnPlay = document.getElementById('btn-play-teaser');

btnPlay.addEventListener('click', () => {
    video.play();
    
    btnPlay.style.opacity = '0';
    btnPlay.style.visibility = 'hidden';
    btnPlay.style.pointerEvents = 'none';
});

video.addEventListener('pause', () => {
    btnPlay.style.opacity = '1';
    btnPlay.style.visibility = 'visible';
    btnPlay.style.pointerEvents = 'auto';
});

