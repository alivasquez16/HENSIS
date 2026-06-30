const primerescena = lottie.loadAnimation({
    container: document.getElementById("escenaZaya"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/escena.json'
});

const luz = lottie.loadAnimation({
    container: document.getElementById("luz"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Luz.json'
});

const luzdos = lottie.loadAnimation({
    container: document.getElementById("luz2"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Luz.json'
});

const luztres = lottie.loadAnimation({
    container: document.getElementById("luz3"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Luz.json'
});

// -----------------------------
// BOTONES
// -----------------------------
const boton = document.getElementById('boton');
const btnSonido = document.getElementById('btnSonido');

// -----------------------------
// AUDIOS
// -----------------------------
const audioPensar = document.getElementById("audioPensar");
const audioNarrador = document.getElementById("audioNarrador");
const audioPasos = document.getElementById("audioPasos");
const audioAmbiente = document.getElementById("audioAmbiente");

// Volúmenes
if (audioPensar) audioPensar.volume = 0.9;
if (audioNarrador) audioNarrador.volume = 0.5;
if (audioPasos) audioPasos.volume = 0.9;
if (audioAmbiente) audioAmbiente.volume = 0.9;

// Lista de audios para mute/unmute
const audios = [audioPensar, audioNarrador, audioPasos, audioAmbiente].filter(a => a);

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
boton.addEventListener("click", function () {

    primerescena.stop();
    primerescena.play();

    luz.stop();
    luz.play();

    luzdos.stop();
    luzdos.play();

    luztres.stop();
    luztres.play();

    // Audio Pensar
    if (audioPensar) {
        audioPensar.currentTime = 0;
        audioPensar.play();
    }

    // Audio Narrador
    if (audioNarrador) {
        audioNarrador.currentTime = 0;
        audioNarrador.play();
    }

    // Audio Pasos
    if (audioPasos) {
        audioPasos.currentTime = 0;
        audioPasos.play();
    }

    // Audio Ambiente
    if (audioAmbiente) {
        audioAmbiente.currentTime = 0;
        audioAmbiente.play();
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