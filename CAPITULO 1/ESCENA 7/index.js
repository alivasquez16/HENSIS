// -----------------------------
// ANIMACIÓN
// -----------------------------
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

// Volumen (solo si existe)
if (audioSuspenso) audioSuspenso.volume = 0.7;

// Lista de audios para mute/unmute
const audios = [];
if (audioSuspenso) audios.push(audioSuspenso);

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
if (boton) {
    boton.addEventListener("click", function () {

        ultimaescena.stop();
        ultimaescena.play();

        // Reproducir audio suspenso
        if (audioSuspenso) {
            audioSuspenso.currentTime = 0;
            audioSuspenso.play();
        }

        this.style.display = "none";
    });
}

// -----------------------------
// BOTÓN DE SONIDO (MUTE / UNMUTE REAL)
// -----------------------------
if (btnSonido && audios.length > 0) {
    btnSonido.addEventListener("click", () => {

        const mute = !audios[0].muted;

        audios.forEach(a => a.muted = mute);

        btnSonido.textContent = mute ? "Unmute" : "Mute";
    });
}