// Lista de preguntas, opciones y la posición de la respuesta correcta.
const preguntas = [
    {
        pregunta: "¿Cuál es el nombre del personaje principal?",
        opciones: ["Johnny Bravo", "Carl", "Suzy", "Chico Bravo"],
        respuestaCorrecta: 0
    },
    {
        pregunta: "¿De qué color es el cabello de Johnny Bravo?",
        opciones: ["Negro", "Castaño", "Rubio", "Rojo"],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿Quién es el mejor amigo intelectual de Johnny?",
        opciones: ["Carl", "Pops", "Suzy", "El señor Huggles"],
        respuestaCorrecta: 0
    },
    {
        pregunta: "¿Qué frase suele usar Johnny Bravo?",
        opciones: ["¡Ay, caramba!", "¡Hey, nena!", "¡Ja, ja!", "¡Excelente!"],
        respuestaCorrecta: 1
    },
    {
        pregunta: "¿Dónde trabaja principalmente Johnny Bravo?",
        opciones: ["En una tienda", "En un gimnasio", "No tiene trabajo fijo", "En una heladería"],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿Cómo se llama la tienda de videojuegos de Carl?",
        opciones: ["Carl's Comix", "Carl's Toys", "Carl's Shop", "Carl's Game Store"],
        respuestaCorrecta: 0
    },
    {
        pregunta: "¿Cómo se llama la madre de Johnny Bravo?",
        opciones: ["Bunny Bravo", "Mary Bravo", "Lucy Bravo", "Nancy Bravo"],
        respuestaCorrecta: 0
    },
    {
        pregunta: "¿Qué animales suele representar el espectáculo de Johnny?",
        opciones: ["Gatos", "Leones", "Perros", "Monos"],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿En qué década se estrenó Johnny Bravo originalmente?",
        opciones: ["Años 80", "Años 90", "Años 2000", "Años 2010"],
        respuestaCorrecta: 1
    },
    {
        pregunta: "¿Qué rasgo define principalmente a Johnny Bravo?",
        opciones: ["Su timidez", "Su enorme ego", "Su inteligencia", "Su velocidad"],
        respuestaCorrecta: 1
    }
];

// Referencias a los elementos que muestran el estado del juego.
const tituloPregunta = document.querySelector("#titulo-pregunta");
const formulario = document.querySelector("#formulario-respuesta");
const contenedorOpciones = document.querySelector("fieldset");
const numeroPregunta = document.querySelector("#numero-pregunta");
const puntuacionElemento = document.querySelector("#puntuacion");
const resultado = document.querySelector("#resultado");

// Variables que controlan el progreso y la puntuación.
let indicePregunta = 0;
let puntuacion = 0;

// Cambia las opciones visibles y muestra la pregunta correspondiente.
function mostrarPregunta() {
    const preguntaActual = preguntas[indicePregunta];

    tituloPregunta.textContent = preguntaActual.pregunta;
    numeroPregunta.textContent = indicePregunta + 1;
    puntuacionElemento.textContent = puntuacion;

    // Recrea las opciones para que cada pregunta tenga sus propias respuestas.
    contenedorOpciones.innerHTML = '<legend>Selecciona una respuesta</legend>';

    preguntaActual.opciones.forEach((opcion, indice) => {
        const etiqueta = document.createElement("label");

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "respuesta";
        radio.value = indice;

        etiqueta.append(radio, document.createTextNode(opcion));
        contenedorOpciones.appendChild(etiqueta);
    });

    resultado.innerHTML = "<p>Selecciona una respuesta para continuar.</p>";
}

// Comprueba si la respuesta seleccionada coincide con la respuesta correcta.
function comprobarRespuesta(respuestaSeleccionada) {
    const respuestaCorrecta = preguntas[indicePregunta].respuestaCorrecta;

    if (respuestaSeleccionada === respuestaCorrecta) {
        puntuacion++;
        resultado.innerHTML = "<p>¡Correcto! Johnny estaría orgulloso.</p>";
    } else {
        resultado.innerHTML = "<p>Incorrecto. La respuesta correcta era: " +
            preguntas[indicePregunta].opciones[respuestaCorrecta] + ".</p>";
    }

    puntuacionElemento.textContent = puntuacion;
}

// Avanza a la siguiente pregunta o muestra el resultado final.
function avanzarJuego() {
    indicePregunta++;

    if (indicePregunta < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultadoFinal();
    }
}

// Muestra la puntuación obtenida al responder todas las preguntas.
function mostrarResultadoFinal() {
    tituloPregunta.textContent = "¡Trivia finalizada!";
    numeroPregunta.textContent = preguntas.length;
    contenedorOpciones.innerHTML = "";

    const mensaje = puntuacion >= 8
        ? "¡Eres un verdadero fan de Johnny Bravo!"
        : puntuacion >= 5
            ? "Buen intento, pero puedes mejorar."
            : "Necesitas volver a ver la serie.";

    resultado.innerHTML = "<p>" + mensaje + "</p><p>Puntuación: " +
        puntuacion + " de " + preguntas.length + "</p>";

    const boton = formulario.querySelector("button");
    boton.textContent = "Jugar otra vez";
    boton.type = "button";

    boton.onclick = reiniciarJuego;
}

// Reinicia todas las variables y vuelve a cargar la primera pregunta.
function reiniciarJuego() {
    indicePregunta = 0;
    puntuacion = 0;

    const boton = formulario.querySelector("button");
    boton.textContent = "Responder";
    boton.type = "submit";
    boton.onclick = null;

    mostrarPregunta();
}

// Procesa el envío del formulario y verifica si existe una respuesta elegida.
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const respuestaElegida = formulario.querySelector('input[name="respuesta"]:checked');

    if (!respuestaElegida) {
        resultado.innerHTML = "<p>Selecciona una opción antes de continuar.</p>";
        return;
    }

    comprobarRespuesta(Number(respuestaElegida.value));

    // Deshabilita temporalmente el envío mientras avanza a la siguiente pregunta.
    const boton = formulario.querySelector("button");
    boton.disabled = true;

    setTimeout(() => {
        boton.disabled = false;
        avanzarJuego();
    }, 900);
});

// Carga automáticamente la primera pregunta al abrir la página.
mostrarPregunta();
