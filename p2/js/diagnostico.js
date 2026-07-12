let moduloActual = "";
let preguntasActuales = [];
let indicePregunta = 0;
let respuestasUsuario = [];
let tiempoSegundos = 0;
let intervaloTimer;

function selectModule(modulo) {
    const nombre = document.getElementById('student-name').value.trim();
    if(!nombre) {
        alert("Por favor, introduce tu nombre completo para comenzar.");
        return;
    }
    
    moduloActual = modulo;
    preguntasActuales = bancoPreguntas[modulo] || [];
    
    if(preguntasActuales.length === 0) {
        alert("Este módulo está en desarrollo o cargando banco adicional.");
        return;
    }
    
    indicePregunta = 0;
    respuestasUsuario = [];
    navigateTo('diagnostico');
    iniciarExamen();
}

function iniciarExamen() {
    document.getElementById('quiz-module-title').innerText = moduloActual.toUpperCase();
    tiempoSegundos = 0;
    clearInterval(intervaloTimer);
    intervaloTimer = setInterval(() => {
        tiempoSegundos++;
        let min = String(Math.floor(tiempoSegundos / 60)).padStart(2, '0');
        let seg = String(tiempoSegundos % 60).padStart(2, '0');
        document.getElementById('timer-display').innerText = `${min}:${seg}`;
    }, 1000);
    
    mostrarPregunta();
}

function mostrarPregunta() {
    const q = preguntasActuales[indicePregunta];
    document.getElementById('quiz-question-title').innerText = `Pregunta ${indicePregunta + 1} de ${preguntasActuales.length}`;
    document.getElementById('question-text').innerText = q.contexto;
    
    const mathBox = document.getElementById('question-math-render');
    mathBox.innerHTML = `$$${q.formula}$$ \n <p style='margin-top:10px;'><b>${q.pregunta}</b></p>`;
    MathJax.typesetPromise(); // Re-renderizar LaTeX en tiempo real
    
    // Progreso
    const porc = ((indicePregunta + 1) / preguntasActuales.length) * 100;
    document.getElementById('quiz-progress').style.width = `${porc}%`;
    
    // Opciones
    const container = document.getElementById('options-container');
    container.innerHTML = "";
    q.opciones.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = "option-btn";
        btn.innerText = opt;
        btn.onclick = () => seleccionarOpcion(idx, btn);
        container.appendChild(btn);
    });
    
    document.getElementById('btn-next-question').disabled = true;
}

function seleccionarOpcion(idx, btn) {
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    respuestasUsuario[indicePregunta] = idx;
    document.getElementById('btn-next-question').disabled = false;
}

function nextQuestion() {
    if(indicePregunta < preguntasActuales.length - 1) {
        indicePregunta++;
        mostrarPregunta();
    } else {
        clearInterval(intervaloTimer);
        procesarResultados();
    }
}