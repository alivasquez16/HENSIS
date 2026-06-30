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
const audioAmbiente = document.getElementById("audioAmbiente");
const audioPasos    = document.getElementById("audioPasos");
const audioPensar   = document.getElementById("audioPensar");

// Volúmenes
if (audioNarrador) audioNarrador.volume = 0.4;
if (audioAmbiente) audioAmbiente.volume = 0.9;
if (audioPasos)    audioPasos.volume    = 0.9;
if (audioPensar)   audioPensar.volume   = 0.9;

// Lista de audios para mute/unmute
const audios = [audioNarrador, audioAmbiente, audioPasos, audioPensar].filter(a => a);

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
boton.addEventListener("click", function () {

    escena.stop();
    escena.play();

    // Narrador
    if (audioNarrador) {
        audioNarrador.currentTime = 0;
        audioNarrador.play();
    }

    // Ambiente
    if (audioAmbiente) {
        audioAmbiente.currentTime = 0;
        audioAmbiente.play();
    }

    // Pasos → reproducir solo 2 segundos
    if (audioPasos) {
        audioPasos.currentTime = 0;
        audioPasos.play();

        setTimeout(() => {
            audioPasos.pause();
        }, 3000); // 2 segundos
    }

    // Pensar → delay de 2 segundos
    if (audioPensar) {
        setTimeout(() => {
            audioPensar.currentTime = 0;
            audioPensar.play();
        }, 3000);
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