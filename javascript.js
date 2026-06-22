/*
let  numero0;
function numero1(){
    numero=1
}
function numero2(){
    numero=2
}
function numero3(){
    numero=3
}
function numero4(){
    numero=4
}
function numero(parametro){
    if(n1==0){
        n1 = parametro
    }else{
        n2 = parametro
    }
}
function resultado(){
    console.log(n1 + n2)
}

function contador(){
    n1 =n1+ 1
    document.getElementById("contar").innerHTML = n1
    console.log(n1)
}

// funcion para incrementar y otra para disminucion 
function contador(operacion){
    if (operacion=1){
        n1=n1 +1
    }else{
        n1 =n1-1
    }
    document.getElementById("contar").innerHTML
}
function saludar(){
    nombre = document.getElementById("inponombre").value;
    document.getElementById("saludo").innerHTML = "hola"+ nombre
}
*/
// Objetos; 
let nombre 
let edad 
let direccion 

const persona1 = {nombre: "Morena", edad: "16", direccion: "Barrio pavon" }

function mostrar() {
    document.getElementById("nombre").innerHTML = persona1.nombre
    document.getElementById("edad").innerHTML = persona1.edad
    document.getElementById("direccion").innerHTML = persona1.direccion
}

function ingresar() {
    persona1.nombre = document.getElementById("ipnombre").value
    persona1.edad = document.getElementById("ipedad").value
    persona1.direccion = document.getElementById("ipdireccion").value
}
const productos = [
  {
    nombre: "Coca-Cola 500ml",
    imagen: "https://imagenes.ejemplo.com/cocacola.jpg",
    descripcion: "Gaseosa Coca-Cola de 500ml bien fría.",
    precio: 1800,
    stock: 25
  },
  {
    nombre: "Papas Lays Clásicas",
    imagen: "https://imagenes.ejemplo.com/lays.jpg",
    descripcion: "Papas fritas sabor clásico en paquete mediano.",
    precio: 1500,
    stock: 18
  },
  {
    nombre: "Alfajor Oreo",
    imagen: "https://imagenes.ejemplo.com/oreo.jpg",
    descripcion: "Alfajor relleno con crema sabor vainilla.",
    precio: 1200,
    stock: 30
  },
  {
    nombre: "Agua Mineral 1.5L",
    imagen: "https://imagenes.ejemplo.com/agua.jpg",
    descripcion: "Botella de agua mineral sin gas.",
    precio: 1400,
    stock: 20
  },
  {
    nombre: "Chocolate Milka",
    imagen: "https://imagenes.ejemplo.com/milka.jpg",
    descripcion: "Chocolate con leche Milka de 55g.",
    precio: 1600,
    stock: 14
  },
  {
    nombre: "Caramelos Sugus",
    imagen: "https://imagenes.ejemplo.com/sugus.jpg",
    descripcion: "Caramelos masticables surtidos.",
    precio: 800,
    stock: 50
  },
  {
    nombre: "Energizante Speed",
    imagen: "https://imagenes.ejemplo.com/speed.jpg",
    descripcion: "Bebida energizante lata de 250ml.",
    precio: 2200,
    stock: 12
  },
  {
    nombre: "Galletitas Oreo",
    imagen: "https://imagenes.ejemplo.com/galletitas-oreo.jpg",
    descripcion: "Galletitas rellenas de crema sabor vainilla.",
    precio: 1700,
    stock: 16
  },
  {
    nombre: "Chicle Beldent",
    imagen: "https://imagenes.ejemplo.com/beldent.jpg",
    descripcion: "Chicles sabor menta sin azúcar.",
    precio: 700,
    stock: 40
  },
  {
    nombre: "Bon o Bon",
    imagen: "https://imagenes.ejemplo.com/bonobon.jpg",
    descripcion: "Bombón de chocolate relleno con pasta de maní.",
    precio: 900,
    stock: 35
  }
];

functionr(){
    for (let i = 0; i < productos.length; i = i + 1) {
        let parrafo = document.createElement("div")
        parrafo.innerHTML=`<h2 id="nombre">${productos.nombre}</h2>
                        <img src="tele.jpg" alt="" id="${productos.imagen}">
                        <p id="detalle">${productos.descripcion}</p>
                        <h3 id="precio">${productos.precio}</h3>
                        <p id="stock">${productos.stock}</p>`
    }

}