function cargarLaboratorio(modulo) {
    navigateTo('laboratorio');
    const container = document.getElementById('lab-dynamic-container');
    
    if (modulo === 'vectores') {
        container.innerHTML = `
            <div class="lab-layout">
                <div class="lab-controls">
                    <h3>Controles Vectoriales</h3>
                    <div class="control-group">
                        <label>Componente X (Horizontal): <span id="val-x">50</span></label>
                        <input type="range" id="slide-x" min="0" max="150" value="50" oninput="actualizarLabVector()">
                    </div>
                    <div class="control-group">
                        <label>Componente Y (Vertical): <span id="val-y">50</span></label>
                        <input type="range" id="slide-y" min="0" max="150" value="50" oninput="actualizarLabVector()">
                    </div>
                </div>
                <div class="lab-canvas-container">
                    <canvas id="vectorCanvas" width="400" height="400" style="background:#1e293b; border-radius:8px;"></canvas>
                </div>
            </div>
        `;
        setTimeout(actualizarLabVector, 100);
    } else {
        container.innerHTML = `
            <div style="text-align:center; padding:3rem; width:100%;">
                <h3>Laboratorio de ${modulo.toUpperCase()}</h3>
                <p>Módulo de visualización en desarrollo gráfico complementario.</p>
                <button class="btn btn-primary" onclick="navigateTo('modules')">Volver a Módulos</button>
            </div>
        `;
    }
}

function actualizarLabVector() {
    const x = parseInt(document.getElementById('slide-x').value);
    const y = parseInt(document.getElementById('slide-y').value);
    
    document.getElementById('val-x').innerText = x;
    document.getElementById('val-y').innerText = y;
    
    const canvas = document.getElementById('vectorCanvas');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Limpiar Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar Plano Base Plano
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(50, 350); ctx.lineTo(350, 350); // Eje X
    ctx.moveTo(50, 350); ctx.lineTo(50, 50);   // Eje Y
    ctx.stroke();
    
    // Dibujar Vector resultante (Línea dinámica)
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(50, 350);
    ctx.lineTo(50 + x * 1.5, 350 - y * 1.5);
    ctx.stroke();
    
    // Flecha del Vector
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(50 + x * 1.5, 350 - y * 1.5, 6, 0, 2 * Math.PI);
    ctx.fill();
}

// Lógica básica del Panel Docente
function cargarDatosDocenteSimulados() {
    const tbody = document.getElementById('teacher-table-body');
    if(!tbody) return;
    tbody.innerHTML = `
        <tr><td>María Mendoza</td><td>5°</td><td>Álgebra</td><td>8/10</td><td>Logrado</td><td><span style="color:green">Completado</span></td></tr>
        <tr><td>Carlos Torres</td><td>4°</td><td>Vectores</td><td>3/10</td><td>Básico</td><td><span style="color:red">Requiere Refuerzo</span></td></tr>
    `;
}

function agregarAlumnoATabla(nombre, grado, modulo, puntaje, nivel) {
    const tbody = document.getElementById('teacher-table-body');
    if(!tbody) return;
    const fila = `<tr><td>${nombre}</td><td>${grado}°</td><td>${modulo.toUpperCase()}</td><td>${puntaje}/10</td><td>${nivel}</td><td><span style="color:green">Evaluado Hoy</span></td></tr>`;
    tbody.innerHTML += fila;
}