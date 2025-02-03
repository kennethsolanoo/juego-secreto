let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

/*let titulo = document.querySelector('h1'); //conecta js con elementps del html en este caso el titulo
titulo.innerHTML = 'Juego del numero secreto'; //mediante el objeto titulo y el metodo iinerhtml se le atribuye el titulo al html

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un numero del 1 al 10';*/

//para no hacer las modificaciones en el html uno por uno, mejor crear una funcion que reciba dos parametros en este caso el 
//elemento de la eqtieuta html a modificar y el texto a insertar en dicha etiqueta
//elemento y texto se crean como variables por lo que no ocupan ""
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}


    condicionesIniciales();
//creacion de la funcion de intento para cuando se le de click
function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); //se hace asi partiendo que solamente habra un input en el html. Sino funcion con parametros
    
    console.log(intentos);
    if(numeroDeUsuario===numeroSecreto){
        asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`); //parametro con template string con operador ternario
        
        //activar boton nuevo juego cuando se acierta:
        document.getElementById('reiniciar').removeAttribute('disabled');

    } else {
        //El usuario no acerto
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor');
        } else {
            asignarTextoElemento('p','El numero secreto es mayor')
        }
        intentos ++;
        limpiarCaja();
    }
    return;
}

//funcion que limpie el numero ingreasado
function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
   
    return;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros:
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');
    } else {

        //crear solucion para que el numero secreto no se repita:
        //si el numero generado esta en la lista:
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del numero secreto!');
    asignarTextoElemento('p',`Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto(); //que se genere otro numero
    intentos = 1; //que reinicie el numero de intentos
    return;
}

//funcion para reiniciar juego o juego nuevo
function reiniciarJuego(){
    //limpiar la caja primero
    limpiarCaja();
    //indicar mensaje de intervalo de numeros o de inicio
    condicionesIniciales()
    //deshabilitar el boton de nuevo juego ya que solo se debe de deshabilitar cuando finaliza el juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}
