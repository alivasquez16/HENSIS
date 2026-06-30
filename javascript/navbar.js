function abrirModalSugerencias(event) {
    if (event) event.preventDefault(); // Evita que la página salte arriba
    const modal = document.getElementById('modalSugerencias');
    if (modal) {
        modal.classList.add('active');
    } else {
        console.error("No se encontró el elemento con ID 'modalSugerencias'");
    }
}

function cerrarModalSugerencias() {
    const modal = document.getElementById('modalSugerencias');
    if (modal) {
        modal.classList.remove('active');
    }
}

window.addEventListener('click', function (e) {
    const modal = document.getElementById('modalSugerencias');
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

function procesarEnvioSugerencia(event) {
    event.preventDefault();

    const boton = document.getElementById('btnEnviarForm');
    const mensajeExito = document.getElementById('mensajeExitoModal');
    const formulario = document.getElementById('formSugerencias');

    boton.innerHTML = "Enviando...";
    boton.style.opacity = "0.7";
    boton.style.pointerEvents = "none";

    setTimeout(() => {
        mensajeExito.classList.add('visible');
        boton.style.display = "none"; 

        setTimeout(() => {
            formulario.reset();
            mensajeExito.classList.remove('visible'); 
            boton.style.display = "flex"; 
            boton.innerHTML = "Enviar Sugerencia <span>→</span>";
            boton.style.opacity = "1";
            boton.style.pointerEvents = "auto";
            
            cerrarModalSugerencias();
        }, 2200);

    }, 800);}