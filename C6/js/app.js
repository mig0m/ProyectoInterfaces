console.log("app.js conectado");
let header = document.querySelector("header");
let tarjetas = document.querySelectorAll(".tarjeta");
console.log("número de tarjetas:", tarjetas.length);

let titulo = document.querySelector("h1");
let botonTitulo = document.getElementById("botonTitulo");
let inputTitulo = document.querySelector("input");
botonTitulo.addEventListener("click", () => {
    if (inputTitulo.value.trim()) titulo.textContent = inputTitulo.value;
})

let tarjeta = document.querySelector(".tarjetas").firstElementChild;
let hermanoTarjeta = tarjeta.nextElementSibling;
hermanoTarjeta.classList.add("destacado");

let boton = document.getElementById("boton");
boton.addEventListener("click", () => {
    tarjeta.classList.toggle("destacado");
});

let botonEj2 = document.getElementById("botonEj2");
// botonEj2.addEventListener("click", () => console.log("Hola")); este es el 2.2, como pusiste que hay que cambiar el mensaje por una acción real entonces dejo comentado esto para que sepas que lo he hecho
botonEj2.addEventListener("click", function() {
    this.classList.toggle("destacado"); // aquí cambio el color de fondo del botón pero como tiene hover entonces deberías quitar el ratón de encima de él para que se vea el cambio
});

let tarjetaEstudio = hermanoTarjeta.nextElementSibling;
/*tarjetaEstudio.addEventListener("mouseover", function() => {
    this.classList.toggle("destacado");
}); 2.4 este es el mouseover con función sin nombre*/
tarjetaEstudio.addEventListener("mouseover", claseDestacado);
function claseDestacado() {
    this.classList.toggle("destacado");
}
// mouseover ocurre cuando el ratón pasa por encima de un elemento, mientras que hover aparte de detectar cuando entras a un elemento también detecta cuando sales.

let btnHamburguesa = document.querySelector(".btn-hamburguesa");
let menu = document.querySelector(".menu-nav");
btnHamburguesa.addEventListener("click", alternarMenu);
function alternarMenu() {
    menu.classList.toggle("abierto");
}

let preguntas = document.querySelectorAll("details");
preguntas.forEach((pregunta) => {
    pregunta.addEventListener("toggle", () => {
        if (pregunta.open) {
            preguntas.forEach((pr) => {
                if (pr !== pregunta) pr.open = false;
            });
        }
    });
});

document.querySelectorAll(".tab").forEach(function (boton) {
    boton.addEventListener("click", function () {
        document.querySelectorAll(".tab").forEach(b => b.classList.remove("activa"));
        document.querySelectorAll(".panel-tab").forEach(p => p.classList.remove("visible"));
        boton.classList.add("activa");
        document.getElementById(boton.dataset.tab).classList.add("visible");
    });
});

const imagenes = ["imagenes/foto1.png", "imagenes/foto2.png", "imagenes/foto3.png"];
let indiceActual = 0;
const visor = document.getElementById("visor");

function mostrarImagen(indice) {
    visor.src = imagenes[indice];
}
document.querySelector(".btn-siguiente").addEventListener("click", function () {
    indiceActual = (indiceActual + 1) % imagenes.length;
    mostrarImagen(indiceActual);
});
document.querySelector(".btn-anterior").addEventListener("click", function () {
    indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
    mostrarImagen(indiceActual);
});
// La parte de arriba es el js de mi ejercicio anterior
const formulario = document.querySelector("form");
const email = document.querySelector("#email");
const errorEmail = document.querySelector("#error-email");

email.addEventListener("invalid", function () {
    if (!email.value.includes("@")) {
        errorEmail.textContent = "El correo debe incluir un @";
        errorEmail.classList.add("visible");
    }
    else errorEmail.classList.remove("visible");
});
formulario.addEventListener("submit", function (event) {
    if (!email.value.includes("@")) {
        event.preventDefault();
        errorEmail.textContent = "El correo debe incluir un @";
        errorEmail.classList.add("visible");
    } 
    else errorEmail.classList.remove("visible");
});