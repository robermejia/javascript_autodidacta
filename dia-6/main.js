let cal1Element = document.getElementById("cal1");
let cal2Element = document.getElementById("cal2");
let cal3Element = document.getElementById("cal3");
let cal4Element = document.getElementById("cal4");
let cal5Element = document.getElementById("cal5");

let resultElement = document.getElementById("result");


function verLista() {
    document.getElementById("tecla").play();
    resultElement.innerHTML = "";

    let misNotas = [cal1Element.value,
    cal2Element.value,
    cal3Element.value,
    cal4Element.value,
    cal5Element.value
    ];
    for (const nota of misNotas) {
        const li = document.createElement("li");
        li.textContent = 'Calificación: ' + nota;
        resultElement.appendChild(li);
    }
};

function calcularPromedio() {
    document.getElementById("tecla").play();
    resultElement.innerHTML = "";
    let misNotas = [
        cal1Element.value,
        cal2Element.value,
        cal3Element.value,
        cal4Element.value,
        cal5Element.value
    ];
    let suma = 0;
    for (let index = 0; index < misNotas.length; index++) {
        const element = misNotas[index];
        suma += parseFloat(element);
    }
    let promedio = suma / misNotas.length;
    resultElement.textContent = 'Promedio: ' + promedio;
}

function obtenerMasAlta() {
    document.getElementById("tecla").play();
    resultElement.innerHTML = "";
    let misNotas = [
        cal1Element.value,
        cal2Element.value,
        cal3Element.value,
        cal4Element.value,
        cal5Element.value
    ];
    let masAlta = Math.max(...misNotas.map(nota => parseFloat(nota)));
    resultElement.textContent = 'Calificación más alta: ' + masAlta;
}

function obtenerAplazos() {
    document.getElementById("tecla").play();
    resultElement.innerHTML = "";
    let misNotas = [
        cal1Element.value,
        cal2Element.value,
        cal3Element.value,
        cal4Element.value,
        cal5Element.value
    ];
    let aplazos = misNotas.filter(nota => parseFloat(nota) < 5);
    if (aplazos.length > 0) {
        resultElement.textContent = 'Aplazos: ' + aplazos.join(', ');
    } else {
        resultElement.textContent = 'No hay aplazos';
    }
};