let elementosElegidos=[];
let puntos = 0; 
let respuestasIncorrectas = 0;
let enunciados=[]
const elementos = document.querySelectorAll('.elementos');
let indiceActual = 0; 


async function traerEnunciados () {
    try {
        const response = await fetch ("./enunciados.json");
        enunciados = await response.json();
        console.log(enunciados);
        cargarEnunciado();
    } catch (error) {
        console.log (error);
        let problema=document.createElement("div")
        problema.innerHTML="<p>Error al cargar enunciados, inténtelo nuevamente más tarde</p>";
        document.body.appendChild(problema);
        
    }
    
}

function cargarEnunciado() {
    if (indiceActual < enunciados.length) {
        document.getElementById("enunciado").innerText = enunciados[indiceActual].consigna;
    } else {
        document.getElementById("enunciado").innerText = "¡Juego Terminado!";
        document.getElementById("reiniciar").style.display = "block";       
    }
}

traerEnunciados();

document.getElementById("inicio").addEventListener("click", function(){
    cargarEnunciado();
    document.getElementById("tabla-periodica").style.display = "grid";
    document.getElementById("juego").style.display = "block";
    elementosElegidos = [];
    mostrarSeleccionados();

    elementos.forEach(elemento => {
        elemento.disabled = false;
        elemento.classList.remove("activo");
    });

    document.getElementById("botones").style.display = "flex";
});


function elegir() {

    elementos.forEach(elemento => {
        elemento.addEventListener('click', (event) => {
            let valor = event.target.value;
            let index = elementosElegidos.indexOf(valor);
            let respuestaCorrecta = enunciados[indiceActual].respuestaCorrecta;
            
            if (index === -1 && elementosElegidos.length<respuestaCorrecta.length) {
                elementosElegidos.push(valor);
                event.target.classList.toggle('activo');
                //console.log(elementosElegidos);
            }
            else {
                document.getElementById("resultado").style.display = "block";
                document.getElementById("resultado").innerHTML = `<p> ...se necesitan ${respuestaCorrecta.length} elementos en esta fórmula.</p>`;
            }

            mostrarSeleccionados();

        });
    });
}



elegir();



function verificarRespuesta () {
    let respuestaCorrecta = enunciados[indiceActual].respuestaCorrecta;
    let esCorrecto = respuestaCorrecta.every(elemento => elementosElegidos.includes(elemento));
    let resultadoDiv = document.getElementById('resultado')
     

  if (esCorrecto) {
        puntos++;
        resultadoDiv.innerHTML = "¡Felicitaciones! Elegiste bien los elementos 🤓. Puntos: " + puntos;
        actualizarRecord();
        indiceActual++;
        cargarEnunciado();

  } else {
        respuestasIncorrectas++;
        resultadoDiv.innerHTML = "😔 Los elementos que elegiste no son correctos. Respuestas incorrectas: " + respuestasIncorrectas;
        
        if (respuestasIncorrectas === 3) {
            resultadoDiv.innerHTML += " 😭¡Perdiste! Tuviste tres respuestas incorrectas.";

            elementos.forEach(elemento => {
            elemento.disabled = true;
            });

            document.getElementById("reiniciar").style.display = "block";
        }
    }

           
    document.querySelectorAll('.elementos').forEach(elemento => {
    elemento.classList.remove('activo');
    });
    elementosElegidos = [];
    mostrarSeleccionados();
}


function mostrarSeleccionados() {
let seleccionadosDiv = document.getElementById('seleccionados');
seleccionadosDiv.innerHTML = `<p>Elementos seleccionados: </p> <p>${elementosElegidos}</p>`;
}


function borrar() {
  document.getElementById("borrar").addEventListener("click", () => {
    if (elementosElegidos.length > 0) {
        const ultimoElemento = elementosElegidos.pop();
        elementos.forEach(elemento => {
            if (elemento.value === ultimoElemento) {
                elemento.classList.remove('activo');
            }
        });

      mostrarSeleccionados();
    }
  });
}

borrar ();

function confirmarSeleccion() {
    let resultadoDiv = document.getElementById('resultado');
    let respuestaCorrecta = enunciados[indiceActual].respuestaCorrecta;


    if (elementosElegidos.length !== respuestaCorrecta.length) {
        resultadoDiv.innerHTML = `<p> ...se necesitan ${respuestaCorrecta.length} elementos en esta fórmula.</p>`;
       return;
    }
    else {
        verificarRespuesta();
    }
}

document.getElementById("confirmar").addEventListener("click", function() {
confirmarSeleccion();
document.getElementById("resultado").style.display = "block";
});



function actualizarRecord() {
    let record = localStorage.getItem("record");

    if (!record) {
        record = 0;
    } else {
        record = parseInt(record); 
    }

    if (puntos > record) {
        localStorage.setItem("record", puntos);
    }

    document.getElementById("puntaje").innerText = "Puntuación más alta: " + localStorage.getItem("record");
}




function reiniciarJuego() {
    elementosElegidos = [];

    puntos = 0;

    respuestasIncorrectas = 0;

    indiceActual=0

    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = "";

    mostrarSeleccionados(); 

    elementos.forEach(elemento => {
        elemento.disabled = false;
        elemento.classList.remove('activo'); 
    });

    document.getElementById("reiniciar").style.display = "none"; 

    cargarEnunciado();
}


document.getElementById("reiniciar").addEventListener("click", reiniciarJuego)

window.onload = function() {
    actualizarRecord();
};