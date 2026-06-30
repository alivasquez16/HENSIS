const personajes = lottie.loadAnimation({
    container: document.getElementById("personajes"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Personajes.json'
});

const Texto = lottie.loadAnimation({
    container: document.getElementById("texto"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Texto.json'
});

// -----------------------------
// BOTONES
// -----------------------------
const boton = document.getElementById('boton');
const btnSonido = document.getElementById('btnSonido');

// -----------------------------
// AUDIOS
// -----------------------------
const audiopasos     = document.getElementById("audiopasos");
const audioAmbiente  = document.getElementById("audioAmbiente");
const audioNarrador  = document.getElementById("audioNarrador");

// Volúmenes (solo si existen)
if (audiopasos)    audiopasos.volume    = 0.5;
if (audioAmbiente) audioAmbiente.volume = 0.8;
if (audioNarrador) audioNarrador.volume = 0.9;

// Lista de audios para mute/unmute (solo los que existen)
const audios = [audiopasos, audioAmbiente, audioNarrador].filter(a => a);

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
if (boton) {
    boton.addEventListener("click", function () {

        personajes.stop();
        personajes.play();

        Texto.stop();
        Texto.play();

        // Audio pasos
        if (audiopasos) {
            audiopasos.currentTime = 0;
            audiopasos.play();
        }

        // Audio ambiente
        if (audioAmbiente) {
            audioAmbiente.currentTime = 0;
            audioAmbiente.play();
        }

        // Audio narrador
        if (audioNarrador) {
            audioNarrador.currentTime = 0;
            audioNarrador.play();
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