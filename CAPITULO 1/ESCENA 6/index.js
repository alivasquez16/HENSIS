// -----------------------------
// ANIMACIONES
// -----------------------------
const zaya2Anim = lottie.loadAnimation({
    container: document.getElementById("zaya2"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/zayaanim2.json'
});

const siluetaAnim = lottie.loadAnimation({
    container: document.getElementById("silueta"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/silueta.json'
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
const audioZaya2     = document.getElementById("audioZaya2");
const audioSilueta   = document.getElementById("audioSilueta");
const audiopensar    = document.getElementById("audiopensar");
const audioAmbiente  = document.getElementById("audioAmbiente");
const audioNarrador  = document.getElementById("audioNarrador");
const btnSonido      = document.getElementById("btnSonido");

// Volúmenes
if (audioZaya2)    audioZaya2.volume    = 0.7;
if (audioSilueta)  audioSilueta.volume  = 0.7;
if (audiopensar)   audiopensar.volume   = 0.9;
if (audioAmbiente) audioAmbiente.volume = 0.9;
if (audioNarrador) audioNarrador.volume = 0.5;

// Lista de audios para mute/unmute
const audios = [audioZaya2, audioSilueta, audiopensar, audioAmbiente, audioNarrador].filter(a => a);

// -----------------------------
// BOTÓN PRINCIPAL
// -----------------------------
if (botonPrincipal) {
    botonPrincipal.addEventListener("click", function () {

        zaya2Anim.stop();
        zaya2Anim.play();

        Texto.stop();
        Texto.play();

        // Audio Zaya2
        if (audioZaya2) {
            audioZaya2.currentTime = 0;
            audioZaya2.play();
        }

        // Audio Pensar
        if (audiopensar) {
            audiopensar.currentTime = 0;
            audiopensar.play();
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

        if (boton1) boton1.style.display = "block";
        if (boton2) boton2.style.display = "block";

        this.style.display = "none";

        const cuca = document.getElementById('cucaracha');
        if (cuca) cuca.classList.add('cuca-movimiento');

        if (burbuja) {
            burbuja.style.display = "block";
            burbuja.classList.add('burbujaAnim');
        }
    });
}

// -----------------------------
// BOTÓN 1 (SILUETA)
// -----------------------------
if (boton1) {
    boton1.addEventListener("click", function () {

        siluetaAnim.stop();
        siluetaAnim.play();

        if (audioSilueta) {
            audioSilueta.currentTime = 0;
            audioSilueta.play();
        }

        this.style.display = "none";
    });
}

// -----------------------------
// BOTÓN 2 (OCULTAR CARTEL)
// -----------------------------
if (boton2) {
    boton2.addEventListener("click", function () {
        const cartel2 = document.getElementById("Cartel_2");
        if (cartel2) cartel2.style.display = "none";
        this.style.display = "none";
    });
}

// -----------------------------
// MUTE / UNMUTE REAL
// -----------------------------
if (btnSonido && audios.length > 0) {
    btnSonido.addEventListener("click", () => {

        const mute = !audios[0].muted;

        audios.forEach(a => a.muted = mute);

        btnSonido.textContent = mute ? "Unmute" : "Mute";
    });
}

// -----------------------------
// CLICK PARA OCULTAR ELEMENTOS
// -----------------------------
["Cartel_1","Cartel_3","Cartel_4","Cartel_5","Cartel_6","Cartel_7","cucaracha"]
    .forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.onclick = function () { this.style.display = "none"; };
        }
    });