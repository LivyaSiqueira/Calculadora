var operando1 = 0;
var operando2 = 0;
var operador = null;
var visor = document.getElementById('visor');

function plot(num) {

   var atual = document.getElementById('visor').value;
   document.getElementById('visor').value = atual +num;

}

function operacao(op) {

    operando1 = visor.value;
    visor.value = '';
    operador = op;

}

function calcular(){

    operando2 = visor.value;
    var conta = operando1 + operador + operando2;
    var resultado = eval(conta);
    visor.value = resultado;

}

function limpa() {

    operando1 = 0;
    operando2 = 0;
    operador = null;
    visor.value = '';

}

document.addEventListener("keydown", function(event) {

    const tecla = event.key;

    if (!isNaN(tecla)) {
        plot(tecla);
    }

     if (isNaN(tecla) && tecla !== "Enter" && tecla !== "Backspace" && tecla !== "." && !["+", "-", "*", "/"].includes(tecla)) {
        event.preventDefault();
    }

    else if (["+", "-", "*", "/"].includes(tecla)) {
        operacao(tecla);
    }

    else if (tecla === "Enter") {
        calcular();
    }

    else if (tecla === "Backspace") {
        limpa();
    }

    else if (tecla === ".") {
        plot(".");
    }

});