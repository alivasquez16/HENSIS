const escenatres = lottie.loadAnimation({
    container: document.getElementById("escena3"),
    renderer: "svg",
    loop: false,
    autoplay: false,
    path: 'img/escenatres.json'
});

const boton = document.getElementById('boton');

// -----------------------------
// AUDIOS
// -----------------------------
const audio = document.getElementById("audioGente");
const audioPasos = document.getElementById("audioPasos");
const audioVoz = document.getElementById("audioVoz");
const audioJadeo = document.getElementById("audioJadeo");
const audioNarrador = document.getElementById("audioNarrador");

const btn = document.getElementById("btnSonido");

// Volúmenes
audio.volume = 0.3;
audioPasos.volume = 0.5;
audioVoz.volume = 0.9;
audioJadeo.volume = 0.9;
if (audioNarrador) audioNarrador.volume = 0.5;

// Guardar estado de cada audio
let estadoAudios = {
    audio: false,
    audioPasos: false,
    audioVoz: false,
    audioJadeo: false,
    audioNarrador: false
};

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
boton.addEventListener("click", function () {

    escenatres.stop();
    escenatres.play();

    // Audio Gente
    audio.currentTime = 0;
    audio.play();
    estadoAudios.audio = true;

    // Audio Pasos
    audioPasos.currentTime = 0;
    audioPasos.play();
    estadoAudios.audioPasos = true;

    // Voz con pequeño delay
    setTimeout(() => {
        audioVoz.currentTime = 0;
        audioVoz.play();
        estadoAudios.audioVoz = true;
    }, 100);

    // Jadeo con delay largo
    setTimeout(() => {
        audioJadeo.currentTime = 0;
        audioJadeo.play();
        estadoAudios.audioJadeo = true;
    }, 12000);

    // Narrador (sin delay)
    if (audioNarrador) {
        audioNarrador.currentTime = 0;
        audioNarrador.play();
        estadoAudios.audioNarrador = true;
    }

    this.style.display = "none";
});

// -----------------------------
// BOTÓN DE SONIDO (TOGGLE)
// -----------------------------
btn.addEventListener("click", () => {

    const todosPausados =
        audio.paused &&
        audioPasos.paused &&
        audioVoz.paused &&
        audioJadeo.paused &&
        (audioNarrador ? audioNarrador.paused : true);

    if (todosPausados) {
        // Reanudar SOLO los que estaban sonando antes
        if (estadoAudios.audio) audio.play();
        if (estadoAudios.audioPasos) audioPasos.play();
        if (estadoAudios.audioVoz) audioVoz.play();
        if (estadoAudios.audioJadeo) audioJadeo.play();
        if (audioNarrador && estadoAudios.audioNarrador) audioNarrador.play();

        btn.textContent = "Pausar";

    } else {
        // Guardar qué audios estaban sonando
        estadoAudios.audio = !audio.paused;
        estadoAudios.audioPasos = !audioPasos.paused;
        estadoAudios.audioVoz = !audioVoz.paused;
        estadoAudios.audioJadeo = !audioJadeo.paused;
        estadoAudios.audioNarrador = audioNarrador ? !audioNarrador.paused : false;

        // Pausar todos
        audio.pause();
        audioPasos.pause();
        audioVoz.pause();
        audioJadeo.pause();
        if (audioNarrador) audioNarrador.pause();

        btn.textContent = "Reproducir";
    }
});