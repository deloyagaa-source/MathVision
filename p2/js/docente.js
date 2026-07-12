// Lógica exclusiva del Panel Docente de MathVision

function cargarDatosDocenteSimulados() {
    const tbody = document.getElementById('teacher-table-body');
    if(!tbody) return;
    
    // Datos iniciales de simulación pedagógica para la sustentación
    tbody.innerHTML = `
        <tr>
            <td>María Mendoza</td>
            <td>5°</td>
            <td>Álgebra</td>
            <td>8/10</td>
            <td><span style="color: #10b981; font-weight: 600;">Logrado</span></td>
            <td><span style="color: #10b981"><i class="fa-solid fa-circle-check"></i> Completado</span></td>
        </tr>
        <tr>
            <td>Carlos Torres</td>
            <td>4°</td>
            <td>Vectores</td>
            <td>3/10</td>
            <td><span style="color: #ef4444; font-weight: 600;">Básico</span></td>
            <td><span style="color: #ef4444"><i class="fa-solid fa-triangle-exclamation"></i> Requiere Refuerzo</span></td>
        </tr>
        <tr>
            <td>Ana López</td>
            <td>3°</td>
            <td>Funciones</td>
            <td>5/10</td>
            <td><span style="color: #f59e0b; font-weight: 600;">En Proceso</span></td>
            <td><span style="color: #f59e0b"><i class="fa-solid fa-clock"></i> Bajo Observación</span></td>
        </tr>
    `;
}

function agregarAlumnoATabla(nombre, grado, modulo, puntaje, nivel) {
    const tbody = document.getElementById('teacher-table-body');
    if(!tbody) return;
    
    let estadoLabel = "";
    if (nivel === "Destacado" || nivel === "Logrado") {
        estadoLabel = '<span style="color: #10b981"><i class="fa-solid fa-circle-check"></i> Evaluado Hoy</span>';
    } else {
        estadoLabel = '<span style="color: #f59e0b"><i class="fa-solid fa-clock"></i> Revisión Requerida</span>';
    }

    const fila = `
        <tr>
            <td>${nombre}</td>
            <td>${grado}°</td>
            <td>${modulo.toUpperCase()}</td>
            <td>${puntaje}/10</td>
            <td><span style="font-weight: 600;">${nivel}</span></td>
            <td>${estadoLabel}</td>
        </tr>
    `;
    tbody.innerHTML += fila;
}