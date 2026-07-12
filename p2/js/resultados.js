let chartInstancia = null;

function procesarResultados() {
    let correctas = 0;
    preguntasActuales.forEach((q, idx) => {
        if(respuestasUsuario[idx] === q.correcta) correctas++;
    });
    
    navigateTo('resultados');
    
    // Calcular Niveles
    let nivel = "Básico";
    if (correctas === preguntasActuales.length) nivel = "Destacado";
    else if (correctas >= 7) nivel = "Logrado";
    else if (correctas >= 4) nivel = "En Proceso";
    
    document.getElementById('res-score').innerText = `${correctas}/${preguntasActuales.length}`;
    document.getElementById('res-level').innerText = `Nivel: ${nivel}`;
    
    const estName = document.getElementById('student-name').value;
    const estGrade = document.getElementById('student-grade').value;
    document.getElementById('student-meta-res').innerText = `Estudiante: ${estName} | Grado: ${estGrade}° Secundaria`;
    
    // Mock de Fortalezas/Debilidades
    const listaF = document.getElementById('list-strengths');
    const listaD = document.getElementById('list-weaknesses');
    listaF.innerHTML = ""; listaD.innerHTML = "";
    
    if(correctas >= 5) {
        listaF.innerHTML = "<li>Comprensión de contextos abstractos y modelamiento matemático base.</li>";
        listaD.innerHTML = "<li>Optimización del tiempo de ejecución operativa.</li>";
    } else {
        listaF.innerHTML = "<li>Reconocimiento básico de elementos geométricos/numéricos.</li>";
        listaD.innerHTML = "<li>Dificultad severa en el despeje algorítmico y propiedades formales.</li>";
    }
    
    document.getElementById('recommendations-text').innerText = `Basado en tu nivel de "${nivel}", se sugiere ingresar de inmediato al módulo interactivo del Laboratorio de Refuerzo para manipular geométricamente las variables críticas.`;
    
    // Renderizar Chart.js
    renderizarGrafico(correctas, preguntasActuales.length - correctas);
    
    // Registrar en panel docente simulado
    agregarAlumnoATabla(estName, estGrade, moduloActual, correctas, nivel);
    
    document.getElementById('btn-go-lab').onclick = () => {
        cargarLaboratorio(moduloActual);
    };
}

function renderizarGrafico(ok, error) {
    const ctx = document.getElementById('resultsChart').getContext('2d');
    if(chartInstancia) chartInstancia.destroy();
    
    chartInstancia = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Correctas', 'Incorrectas'],
            datasets: [{
                data: [ok, error],
                backgroundColor: ['#10b981', '#ef4444']
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
}