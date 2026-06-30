const textos = lottie.loadAnimation({
    container: document.getElementById("textos"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Textos.json'
});

const graficos = lottie.loadAnimation({
    container: document.getElementById("graficos"),
    render: "svg",
    loop: false,
    autoplay: false,
    path: 'img/Graficos.json'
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
const audioNoticia  = document.getElementById("audioNoticia");

// Volúmenes
if (audioNarrador) audioNarrador.volume = 0.9;
if (audioNoticia)  audioNoticia.volume  = 0.1;

// Lista de audios para mute/unmute
const audios = [audioNarrador, audioNoticia].filter(a => a);

// -----------------------------
// BOTÓN PRINCIPAL (TEXTOS)
// -----------------------------
boton.addEventListener("click", function () {

    textos.stop();
    textos.play();

    // Audio Narrador
    if (audioNarrador) {
        audioNarrador.currentTime = 0;
        audioNarrador.play();
    }

    // Audio Noticia
    if (audioNoticia) {
        audioNoticia.currentTime = 0;
        audioNoticia.play();
    }

    this.style.display = "none";
    boton2.style.display = "block";
});

// -----------------------------
// BOTÓN 2 (GRÁFICOS)
// -----------------------------
boton2.addEventListener("click", function () {

    graficos.stop();
    graficos.play();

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