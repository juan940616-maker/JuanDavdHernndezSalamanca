// Selección de elementos
const btnFlotante = document.getElementById('btn-flotante');
const menuDesplegable = document.getElementById('menu-desplegable');
const body = document.body;

// 1. Funcionalidad del Menú Flotante
function toggleMenu(e) {
    if(e) e.stopPropagation();
    menuDesplegable.classList.toggle('activo');
    // Opcional: Bloquear scroll si el menú es muy grande
    // body.classList.toggle('no-scroll');
}

btnFlotante.addEventListener('click', toggleMenu);

// 2. Cerrar menú al hacer clic en un enlace o fuera de él
document.addEventListener('click', (e) => {
    if (!menuDesplegable.contains(e.target) && !btnFlotante.contains(e.target)) {
        menuDesplegable.classList.remove('activo');
    }
});

// Cerrar al clickear cualquier link del menú
const navLinks = document.querySelectorAll('.menu-desplegable a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuDesplegable.classList.remove('activo');
    });
});

// 3. Gestión de Modales
function abrirModal(id) {
    const modal = document.getElementById(`modal-${id}`);
    if (modal) {
        modal.style.display = 'flex';
        body.classList.add('no-scroll');
    }
}

function cerrarModal(id) {
    const modal = document.getElementById(`modal-${id}`);
    if (modal) {
        modal.style.display = 'none';
        body.classList.remove('no-scroll');
    }
}

// Cerrar modal si se hace clic fuera del contenido
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = 'none';
        body.classList.remove('no-scroll');
    }
};