let puntos = 0; 
let vidas =3;
let indiceActual = 0; 
let etiquetas= [];
let etiquetasElegidas={};
let juegoActivo = true;



async function traerEtiquetas () {
    try {
        const response = await fetch ("./etiquetas.json");
        const datos = await response.json();
        etiquetas = datos.sort(() => Math.random() - 0.5);
        console.log(etiquetas);
        cargarEnunciado();
    } catch (error) {
        console.log (error);
        let problema=document.createElement("div")
        problema.innerHTML="<p>Error al cargar enunciados, inténtelo nuevamente más tarde</p>";
        document.body.appendChild(problema);
        
    }
    
}

traerEtiquetas();

function cargarEnunciado() {
  if (!juegoActivo) return;
  if (indiceActual < etiquetas.length) {
    document.getElementById("enunciado").innerText = etiquetas[indiceActual].elemento;
      etiquetasElegidas = {
      simbQco: document.getElementById("simboloQuimico").value="",
      nroAtomico: document.getElementById("numeroAtomico").value="",
      clase: document.getElementById("claseElemento").value=""
    };
  } else {
    document.getElementById("enunciado").innerText = "¡Juego Terminado!";
    detenerJuego();
  }
}

document.getElementById("inicio").addEventListener("click", function() {
  cargarEnunciado();
  document.getElementById("juego").style.display = "block"
});

document.getElementById("confirmar").addEventListener("click", function() {
  etiquetasElegidas = {
    simbQco: document.getElementById("simboloQuimico").value.trim().toUpperCase(),
    nroAtomico: parseInt(document.getElementById("numeroAtomico").value, 10),
    clase: document.getElementById("claseElemento").value,
  };
  
  //console.log(etiquetasElegidas);
  verificar();
});



function verificar() {
document.getElementById("resultado").style.display = "block";
  if (
    etiquetas[indiceActual].simbQco=== etiquetasElegidas.simbQco &&
    etiquetas[indiceActual].nroAtomico === etiquetasElegidas.nroAtomico &&
    etiquetas[indiceActual].clase === etiquetasElegidas.clase
  ) {
    puntos++;
    document.getElementById("resultado").innerHTML = "<p> ¡Excelente! 🤓 </p>";
    document.getElementById("puntos").innerHTML=`<p>Puntos ${puntos} </p>`;
    actualizarRecord();
    cargarEnunciado();
  } else {
    vidas--;
    document.getElementById("resultado").innerHTML = "<p> 🫤 La información no es correcta. ¡Seguí intentando! </p>";
    document.getElementById("vidas").innerHTML=`<p>Vidas ${vidas} </p>`;

    if (vidas === 0) {
      document.getElementById("resultado").innerText=" 😭¡Perdiste! Tuviste tres respuestas incorrectas.";
      detenerJuego();
      return;
    }
  }

  indiceActual++;
  cargarEnunciado();
};

function detenerJuego() {
  juegoActivo = false;
  document.getElementById("confirmar").style.display = "none"
  document.getElementById("reiniciar").style.display = "block"
}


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
  puntos = 0;
  vidas = 3;
  indiceActual = 0;
  juegoActivo = true;
  etiquetas.sort(() => Math.random() - 0.5);
  document.getElementById("puntos").innerHTML = `<p>Puntos: 0 </p>`;
  document.getElementById("vidas").innerHTML = `<p>Vidas: 3 </p>`;
  document.getElementById("resultado").innerHTML = "";
  document.getElementById("reiniciar").style.display = "none";
  document.getElementById("confirmar").style.display = "inline-block";
  
  cargarEnunciado();
}

document.getElementById("reiniciar").addEventListener("click", reiniciarJuego)

window.onload = function() {
    actualizarRecord();
};