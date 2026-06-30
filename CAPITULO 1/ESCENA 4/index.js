// -----------------------------
// ANIMACIONES
// -----------------------------
// -----------------------------
// ANIMACIONES
// -----------------------------
const grietaAnim = lottie.loadAnimation({
    container: document.getElementById("grieta"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Grieta.json'
});

const manchaAnim = lottie.loadAnimation({
    container: document.getElementById("mancha"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Mancha.json'
});

const zayaAnim = lottie.loadAnimation({
    container: document.getElementById("zaya"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/zaya.json'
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
const boton1 = document.getElementById('boton1');
const boton2 = document.getElementById('boton2');
const botonPrincipal = document.getElementById('boton');
const burbuja = document.getElementById('burbuja');

// -----------------------------
// AUDIOS
// -----------------------------
const audio = document.getElementById("audioGente");
const audioPasos = document.getElementById("audioPasos");
const audiopensar = document.getElementById("audiopensar");
const audioNarrador = document.getElementById("audioNarrador");
const btnSonido = document.getElementById("btnSonido");

// Volúmenes
audio.volume = 0.3;
audioPasos.volume = 0.9;
if (audioNarrador) audioNarrador.volume = 0.5;

// Guardar estado de cada audio
let estadoAudios = {
    audio: false,
    audioPasos: false,
    audiopensar: false,
    audioNarrador: false
};

// -----------------------------
// BOTÓN PRINCIPAL (ZAYA + TEXTO)
// -----------------------------
botonPrincipal.addEventListener("click", function () {

    zayaAnim.stop();
    zayaAnim.play();

    Texto.stop();
    Texto.play();

    boton1.style.display = "block";
    boton2.style.display = "block";

    this.style.display = "none";

    document.getElementById('chispas').classList.add('chispas-momvimiento');

    burbuja.style.display = "block";
    burbuja.classList.add('burbujaAnim');

    // 🔊 Reproducir audios
    audio.currentTime = 0;
    audio.play();
    estadoAudios.audio = true;

    audioPasos.currentTime = 0;
    audioPasos.play();
    estadoAudios.audioPasos = true;

    audiopensar.currentTime = 0;
    audiopensar.play();
    estadoAudios.audiopensar = true;

    // 🔊 Narrador
    if (audioNarrador) {
        audioNarrador.currentTime = 0;
        audioNarrador.play();
        estadoAudios.audioNarrador = true;
    }
});

// -----------------------------
// BOTÓN GRIETA
// -----------------------------
boton1.addEventListener("click", function () {
    grietaAnim.stop();
    grietaAnim.play();
    this.style.display = "none";
});

// -----------------------------
// BOTÓN MANCHA
// -----------------------------
boton2.addEventListener("click", function () {
    manchaAnim.stop();
    manchaAnim.play();
    this.style.display = "none";
});

// -----------------------------
// BOTÓN DE SONIDO (TOGGLE GLOBAL)
// -----------------------------
btnSonido.addEventListener("click", () => {

    const todosPausados =
        audio.paused &&
        audioPasos.paused &&
        audiopensar.paused &&
        (audioNarrador ? audioNarrador.paused : true);

    if (todosPausados) {
        // Reanudar SOLO los que estaban sonando antes
        if (estadoAudios.audio) audio.play();
        if (estadoAudios.audioPasos) audioPasos.play();
        if (estadoAudios.audiopensar) audiopensar.play();
        if (audioNarrador && estadoAudios.audioNarrador) audioNarrador.play();

        btnSonido.textContent = "Pausar";

    } else {
        // Guardar qué audios estaban sonando
        estadoAudios.audio = !audio.paused;
        estadoAudios.audioPasos = !audioPasos.paused;
        estadoAudios.audiopensar = !audiopensar.paused;
        estadoAudios.audioNarrador = audioNarrador ? !audioNarrador.paused : false;

        // Pausar todos
        audio.pause();
        audioPasos.pause();
        audiopensar.pause();
        if (audioNarrador) audioNarrador.pause();

        btnSonido.textContent = "Reproducir";
    }
});

// -----------------------------
// CHISPAS CLICK
// -----------------------------
document.getElementById("chispas").onclick = function () {
    this.style.display = "none";
};