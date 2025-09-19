let numeroSecreto = 0; // condiciones generales va a dar el valor, entonces esto es insignificante, sim embargo es necesaria la variable.
let intentos = 0;
let listaNumerosSorteados = []
let numeroMaximo = 10

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

//html
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);


    console.log(intentos);

   if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`); //operador ternario
        document.getElementById('reiniciar').removeAttribute('disabled');

   } else {
    //el usuario no acertó
        if (numeroDeUsuario > numeroSecreto){
         asignarTextoElemento('p', 'El número secreto es menor');
        } else {
         asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
   }
    return;

}

function limpiarCaja() {
    let valorCaja = document.querySelector('#valorUsuario') //#
    valorCaja.value ='';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()* numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya se sortearon todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'ya se sortearon todos los numeros posibles');

        } else {
        // SI EL NUMERO GENERADO ESTÁ INCLUID EN LA LISTA 
        if(listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
        } else{ 
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;


        }

    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //iniciar mensaje de intervalo de números
    condicionesIniciales();
    // generar el número aleatorio
    // inicializar el número de intentos 
    // desabilitar el botón del nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
    


}

condicionesIniciales();
