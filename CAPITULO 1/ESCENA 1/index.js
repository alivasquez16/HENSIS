const primerescena = lottie.loadAnimation({
    container: document.getElementById("escena"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/escena 1.json'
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
if (audioSuspenso) {
    audioSuspenso.volume = 0.8;
}

// Lista de audios para mute/unmute (solo si existe)
const audios = [];
if (audioSuspenso) audios.push(audioSuspenso);

// -----------------------------
// BOTÓN PRINCIPAL (INICIA TODO)
// -----------------------------
if (boton) {
    boton.addEventListener("click", function () {

        primerescena.stop();
        primerescena.play();

        // Reproducir audio suspenso si existe
        if (audioSuspenso) {
            audioSuspenso.currentTime = 0;
            audioSuspenso.play();
        }

        this.style.display = "none";
    });
}

// -----------------------------
// BOTÓN DE SONIDO (MUTE / UNMUTE)
// -----------------------------
if (btnSonido && audios.length > 0) {
    btnSonido.addEventListener("click", () => {

        const mute = !audios[0].muted;

        audios.forEach(a => a.muted = mute);

        btnSonido.textContent = mute ? "Unmute" : "Mute";
    });
}