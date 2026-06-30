const escena = lottie.loadAnimation({
    container: document.getElementById("escena"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/escena.json'
});

// -----------------------------
// BOTONES
// -----------------------------
const boton = document.getElementById('boton');
const btnSonido = document.getElementById('btnSonido');

// -----------------------------
// AUDIOS
// -----------------------------
const audioNarrador = document.getElementById("audioNarrador");
const audioStatica  = document.getElementById("audioStatica");
const audioViento   = document.getElementById("audioViento");

// Volúmenes
if (audioNarrador) audioNarrador.volume = 0.9;
if (audioStatica)  audioStatica.volume  = 0.1;
if (audioViento)   audioViento.volume   = 0.4;

// Lista de audios para mute/unmute
const audios = [audioNarrador, audioStatica, audioViento].filter(a => a);

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
boton.addEventListener("click", function () {

    escena.stop();
    escena.play();

    // Audio Narrador
    if (audioNarrador) {
        audioNarrador.currentTime = 0;
        audioNarrador.play();
    }

    // Audio Estática
    if (audioStatica) {
        audioStatica.currentTime = 0;
        audioStatica.play();
    }

    // Audio Viento
    if (audioViento) {
        audioViento.currentTime = 0;
        audioViento.play();
    }

    this.style.display = "none";
});

// -----------------------------
// BOTÓN DE SONIDO (MUTE / UNMUTE REAL)
// -----------------------------
btnSonido.addEventListener("click", () => {

    const mute = !audios[0].muted;

    audios.forEach(a => a.muted = mute);

    btnSonido.textContent = mute ? "Unmute" : "Mute";
});