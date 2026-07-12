document.addEventListener("DOMContentLoaded", () => {
    navigateTo('home');
    cargarDatosDocenteSimulados();
});

function navigateTo(sectionId) {
    document.querySelectorAll('.app-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    
    const targetSection = document.getElementById(`sec-${sectionId}`);
    if(targetSection) targetSection.classList.add('active');
    
    // Marcar link activo
    const activeLink = document.querySelector(`[onclick="navigateTo('${sectionId}')"]`);
    if(activeLink) activeLink.classList.add('active');
}