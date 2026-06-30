const ultimaescena = lottie.loadAnimation({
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
// AUDIO
// -----------------------------
const audioSuspenso = document.getElementById("audioSuspenso");

// Volumen
if (audioSuspenso) audioSuspenso.volume = 0.9;

// Lista de audios para mute/unmute
const audios = [audioSuspenso].filter(a => a);

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
boton.addEventListener("click", function () {

    ultimaescena.stop();
    ultimaescena.play();

    // Audio Suspenso
    if (audioSuspenso) {
        audioSuspenso.currentTime = 0;
        audioSuspenso.play();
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