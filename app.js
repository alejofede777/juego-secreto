
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteado = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;  

}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor');
        }else {
            asignarTextoElemento('p','El numero secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
    
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = ''; 


}

function generarNumeroSecreto() {
     let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; 
     
     console.log(numeroGenerado);
     console.log(listaNumerosSorteado);

     if (listaNumerosSorteado.length == numeroMaximo){
      asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');

     }else {
        if (listaNumerosSorteado.includes(numeroGenerado)){
              return generarNumeroSecreto();
        } else {
            listaNumerosSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
      }
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('.texto__parrafo', `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    


}



function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalo de numeros
    //generar el numero aleatorio
    //inicializar el numero de intentos
    condicionesIniciales();
    //deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
    
}

condicionesIniciales();


//este el el codigo del curso posiblemente reutilizable.
/*

function hola(){
    console.log("Hola mundo");
}

hola();

function mostrarNombre(nombre) {
    console.log(`hola como estas ${nombre}`);
}
mostrarNombre("alejo");



function numeroDoble(num){
    return num * 2;
}

let resultadoDoble = numeroDoble(5);
console.log(resultadoDoble);



function parametroDeTres(a, b, c){
    return (a + b + c) / 3;
}

let porcentaje = parametroDeTres(10, 3, 8);
console.log(porcentaje);


function numeroMayor(a, b) {
    return a > b ? a : b;
}

let encontrarNumeroMayor = numeroMayor(15, 9);
console.log(encontrarNumeroMayor);

function multiplicarNumero(num1) {
    return num1 * num1;
}

let resuladoFinal = multiplicarNumero(2);
console.log(resuladoFinal)
*/

/*
//1
function calcularMasaCorporal(altura, peso) {
    let imc = peso / (altura * altura);
    return imc;
  
}

//2

function calcularFactorial(numero) {
  if (numero === 0 || numero === 1) {
    return 1;
  } else {
    return numero * calcularFactorial(numero - 1);
  }
}
// Ejemplo de uso
let numero = 5;
let resultado = calcularFactorial(numero);
console.log(`El factorial de ${numero} es ${resultado}`);
// 3
function convertirDolaresAReales(dolares) {
  var cotizacionDolar = 4.80;
  var reales = dolares * cotizacionDolar;
  return reales;
}
// Ejemplo de uso
let valorEnDolar = 50;
let valorEnReales = convertirDolaresAReales(valorEnDolar);
console.log(`${valorEnDolar} dólares  es R$ ${valorEnReales}`);

//4
function calcularAreaYPerimetroRectangular(altura, anchura) {
  var area = altura * anchura;
  var perimetro = 2 * (altura + anchura);
  console.log("Área: " + area);
  console.log("Perímetro: " + perimetro);
}
// Ejemplo de uso
let altura = 3; // en metros
let anchura = 5; // en metros
calcularAreaYPerimetroRectangular(altura, anchura);
//5

function calcularAreaYPerimetroCircular(radio) {
  var pi = 3.14;
  var area = pi * radio * radio;
  var perimetro = 2 * pi * radio;
  console.log("Área: " + area);
  console.log("Perímetro: " + perimetro);
}
// Ejemplo de uso
let radio = 4; // en metros
calcularAreaYPerimetroCircular(radio);

//6
function mostrarTablaDeMultiplicar(numero) {
  for (var i = 1; i <= 10; i++) {
    var resultado = numero * i;
    console.log(numero + " x " + i + " = " + resultado);
  }
}
// Ejemplo de uso
let numero = 7;
mostrarTablaDeMultiplicar(numero);
*/
/*
listaCompras.length muestra la cantidad de elementos de una lista.


La propiedad "length" se utiliza para obtener la cantidad de elementos en una lista o array en JavaScript.

Alternativa correta
El código listaCompras[3] mostrará el elemento Pan.


El código listaCompras[3] en realidad mostrará el elemento "Pan", ya que el índice 0 corresponde a "Manzana", 1 a "Arroz", 2 a "Leche" y 3 a "Pan".
*/

