const escena = lottie.loadAnimation({
    container: document.getElementById("escena"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/escena.json'
});

const siluetaAnim = lottie.loadAnimation({
    container: document.getElementById("silueta"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/silueta.json'
});

const vozint = lottie.loadAnimation({
    container: document.getElementById("vozint"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/vozint.json'
});

// -----------------------------
// BOTONES
// -----------------------------
const boton = document.getElementById('boton');
const boton2 = document.getElementById('boton2');
const btnSonido = document.getElementById('btnSonido');

// -----------------------------
// AUDIOS
// -----------------------------
const audioNarrador = document.getElementById("audioNarrador");
const audioViento   = document.getElementById("audioViento");

// Volúmenes
if (audioNarrador) audioNarrador.volume = 0.7;
if (audioViento)   audioViento.volume   = 0.2;

// Lista de audios para mute/unmute
const audios = [audioNarrador, audioViento].filter(a => a);

// -----------------------------
// BOTÓN PRINCIPAL (ESCENA)
// -----------------------------
boton.addEventListener("click", function () {

    escena.stop();
    escena.play();

    // Audio Narrador
    if (audioNarrador) {
        audioNarrador.currentTime = 0;
        audioNarrador.play();
    }

    // Audio Viento
    if (audioViento) {
        audioViento.currentTime = 0;
        audioViento.play();
    }

    this.style.display = "none";
    boton2.style.display = "block";
});

// -----------------------------
// BOTÓN 2 (SILUETA + VOZ)
// -----------------------------
boton2.addEventListener("click", function () {

    siluetaAnim.stop();
    siluetaAnim.play();

    vozint.stop();
    vozint.play();

    this.style.display = "none";
});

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