function toggleCapitulo(idCapitulo) {
    document.querySelectorAll('.chapter-dropdown-details').forEach(el => {
        if (el.id !== `cap-desc-${idCapitulo}`) {
            el.classList.remove('open');
        }
    });

    const target = document.getElementById(`cap-desc-${idCapitulo}`);
    target.classList.toggle('open');
}

function abrirModalPj(nombre, historia) {
    document.getElementById('modalPjNombre').innerText = nombre;
    document.getElementById('modalPjHistoria').innerText = historia;
    document.getElementById('modalPersonaje').classList.add('active');
}

function cerrarModalPj(event) {
    if (event.target === document.getElementById('modalPersonaje')) {
        document.getElementById('modalPersonaje').classList.remove('active');
    }
}

document.addEventListener("DOMContentLoaded", function() {
    const collage = document.getElementById('collagePersonajes');
    
    if (collage) {
        setInterval(() => {
            const items = Array.from(collage.children);
            items.forEach(item => {
                const aleatorio = Math.floor(Math.random() * 4) + 1;
                item.style.order = aleatorio;
            });
        }, 3500); 
    }
});