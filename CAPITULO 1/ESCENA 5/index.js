// -----------------------------
// ANIMACIONES
// -----------------------------
// -----------------------------
// ANIMACIONES
// -----------------------------
const escenacomple = lottie.loadAnimation({
    container: document.getElementById("escenacomple"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/escenacuatro.json'
});

const guardia = lottie.loadAnimation({
    container: document.getElementById("guardia"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/guardia.json'
});

// -----------------------------
// BOTONES
// -----------------------------
const boton = document.getElementById('boton');
const boton2 = document.getElementById('boton2');
const burbuja = document.getElementById('burbuja');

// -----------------------------
// AUDIOS
// -----------------------------
const audioZaya = document.getElementById("audioZaya");
const audioGuardia = document.getElementById("audioGuardia");
const audioAmbiente = document.getElementById("audioAmbiente");
const audioNarrador = document.getElementById("audioNarrador");
const btnSonido = document.getElementById("btnSonido");

// Volúmenes
if (audioZaya) audioZaya.volume = 0.9;
if (audioGuardia) audioGuardia.volume = 0.9;
if (audioAmbiente) audioAmbiente.volume = 0.9;
if (audioNarrador) audioNarrador.volume = 0.5;

// Lista de audios para mute/unmute
const audios = [];
if (audioZaya) audios.push(audioZaya);
if (audioGuardia) audios.push(audioGuardia);
if (audioAmbiente) audios.push(audioAmbiente);
if (audioNarrador) audios.push(audioNarrador);

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
boton.addEventListener("click", function () {

    escenacomple.stop();
    escenacomple.play();

    // Audio Zaya (con delay)
    if (audioZaya) {
        setTimeout(() => {
            audioZaya.currentTime = 0;
            audioZaya.play();
        }, 1000);
    }

    // Audio Ambiente
    if (audioAmbiente) {
        audioAmbiente.currentTime = 0;
        audioAmbiente.play();
    }

    // Audio Narrador
    if (audioNarrador) {
        audioNarrador.currentTime = 0;
        audioNarrador.play();
    }

    boton2.style.display = "block";
    this.style.display = "none";
});

// -----------------------------
// BOTÓN 2 (GUARDIA)
// -----------------------------
boton2.addEventListener("click", function () {

    guardia.stop();
    guardia.play();

    // Audio Guardia
    if (audioGuardia) {
        audioGuardia.currentTime = 0;
        audioGuardia.play();
    }

    burbuja.style.display = "block";
    burbuja.classList.add('burbujaAnim');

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