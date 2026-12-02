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