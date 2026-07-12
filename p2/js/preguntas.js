const bancoPreguntas = {
    algebra: [
        {
            contexto: "Un microempresario textil modela sus utilidades mensuales mediante una función cuadrática. Si la ecuación de rendimiento es: ",
            formula: "U(x) = -x^2 + 12x - 20",
            pregunta: "¿Cuáles son los puntos de equilibrio donde la utilidad es cero?",
            opciones: ["x = 2 y x = 10", "x = 4 y x = 5", "x = 0 y x = 20", "x = 3 y x = 9"],
            correcta: 0,
            competencia: "Ecuaciones Cuadráticas"
        },
        {
            contexto: "Un sistema de antenas de telecomunicación define sus señales mediante un sistema de ecuaciones lineales:",
            formula: "\\begin{cases} 2x + y = 10 \\\\ x - y = 2 \\end{cases}",
            pregunta: "Encuentra el punto de intersección espacial de las señales.",
            opciones: ["(4, 2)", "(3, 4)", "(5, 0)", "(2, 6)"],
            correcta: 0,
            competencia: "Sistemas Lineales"
        }
        // Puedes duplicar o expandir hasta rellenar las 10 preguntas por categoría convenientemente
    ],
    vectores: [
        {
            contexto: "Un dron de rescate realiza un desplazamiento desde su base representado por el siguiente vector coordenado:",
            formula: "\\vec{v} = (3, 4)",
            pregunta: "¿Cuál es la magnitud exacta del vector de desplazamiento?",
            opciones: ["5 unidades", "7 unidades", "25 unidades", "3.5 unidades"],
            correcta: 0,
            competencia: "Magnitud vectorial"
        },
        {
            contexto: "Dos fuerzas actúan sobre un mismo punto de anclaje de un puente colgante. Si los componentes ortogonales son de igual magnitud:",
            formula: "\\vec{f_1} = (5, 5)",
            pregunta: "¿Cuál es el ángulo de dirección de dicha fuerza con respecto al eje horizontal?",
            opciones: ["45°", "90°", "30°", "60°"],
            correcta: 0,
            competencia: "Dirección vectorial"
        }
    ],
    funciones: [
        {
            contexto: "El crecimiento de una colonia bacteriana en un laboratorio biológico sigue un modelo exponencial continuo:",
            formula: "f(x) = 2^x",
            pregunta: "Si el tiempo real evaluado no acepta valores negativos, ¿cuál es el Rango correcto de la función?",
            opciones: ["[1, +\\infty\\rangle", "\\langle0, +\\infty\\rangle", "\\mathbb{R}", "[0, +\\infty\\rangle"],
            correcta: 0,
            competencia: "Rango exponencial"
        }
    ],
    geometria: [
        {
            contexto: "Una plaza arqueológica tiene una planta elíptica perfectamente simétrica parametrizada mediante la ecuación:",
            formula: "\\frac{x^2}{25} + \frac{y^2}{9} = 1",
            pregunta: "¿Cuál es la longitud del semieje mayor horizontal?",
            opciones: ["5 unidades", "3 unidades", "25 unidades", "9 unidades"],
            correcta: 0,
            competencia: "Elipse"
        }
    ]
};