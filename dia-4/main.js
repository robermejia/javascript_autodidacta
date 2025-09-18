let input1Element = document.getElementById('input1');
let input2Element = document.getElementById('input2');
let resultadoElement = document.getElementById('salida');

function sumar(input1Element, input2Element) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Number(input1Element.value) + Number(input2Element.value);
}
function restar(input1Element, input2Element) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Number(input1Element.value) - Number(input2Element.value);
}
function multiplicar(input1Element, input2Element) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Number(input1Element.value) * Number(input2Element.value);
}
function dividir(input1Element, input2Element) {
    document.getElementById('audio').play();
    if (Number(input2Element.value) === 0) {
        return resultadoElement.textContent = "Error: División por cero";
    }
    return resultadoElement.textContent = Number(input1Element.value) / Number(input2Element.value);
}
function potencia(input1Element, input2Element) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Math.pow(Number(input1Element.value), Number(input2Element.value));
}   
function raiz(input1Element, input2Element) {
    document.getElementById('audio').play();
    if (Number(input1Element.value) < 0) {
        return resultadoElement.textContent = "Error: Raíz de número negativo";
    }
    return resultadoElement.textContent = Math.pow(Number(input1Element.value), 1 / Number(input2Element.value));   
}
function absoluto(resultadoElement) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Math.abs(Number(resultadoElement.textContent));
}
function random(input1Element, input2Element) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Math.random() * (Number(input2Element.value) - Number(input1Element.value)) + Number(input1Element.value);
}
function round(resultadoElement) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Math.round(Number(resultadoElement.textContent));
}
function floor(resultadoElement) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Math.floor(Number(resultadoElement.textContent));
}   
function ceil(resultadoElement) {
    document.getElementById('audio').play();
    return resultadoElement.textContent = Math.ceil(Number(resultadoElement.textContent));
}
function reset(input1Element, input2Element, resultadoElement) {
    document.getElementById('audio').play();
    input1Element.value = '';
    input2Element.value = '';
    resultadoElement.textContent = '0';
}