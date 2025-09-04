/* * Script para la gestión interactiva de una lista de planetas en una aplicación web.
 *
 * Objetivo:
 * Permitir al usuario visualizar, agregar y eliminar planetas de una lista, mostrando información relevante de cada uno,
 * así como alternar la visibilidad de la lista y mantener un contador actualizado de planetas.
 *
 * Paso a paso del proceso:
 * 1. Inicializar la lista con algunos planetas predefinidos y mostrarlos en pantalla.
 * 2. Permitir al usuario agregar nuevos planetas mediante un formulario, validando que ambos campos estén completos.
 * 3. Cada planeta agregado se muestra con su nombre, información y un botón para eliminarlo.
 * 4. Al eliminar un planeta, se actualiza la lista y el contador de planetas.
 * 5. Proveer un botón para mostrar u ocultar la lista de planetas.
 * 6. Mantener actualizado el contador de planetas en todo momento. */

const form = document.getElementById('form');
const nombre = document.getElementById('nombre');
const dato = document.getElementById('dato');
const lista = document.getElementById('planetas');
const toggle = document.getElementById('toggle');
const contador = document.getElementById('contador');

let total = 0; // Ponemos en cero el contador

const planetasIniciales = [
    {
        nombre: "Mercurio",
        dato: "El planeta mas cercano al Sol"
    },
    {
        nombre: "Jupiter",
        dato: "El planeta mas grande del siste,a solar"
    },
    {
        nombre: "Saturno",
        dato: "El planeta con los anillos mas grande del sistema solar"
    },

]

planetasIniciales.forEach(p => agregarPlaneta(p.nombre, p.dato));

//este codigo comanda el formulario
form.addEventListener("submit", (e)=> {
    e.preventDefault();

    if (nombre.value.trim() === "" || dato.value.trim() === ""){
        alert("Completa los campos ❌");
        return;
    }

    agregarPlaneta(nombre.value, dato.value);
    nombre.value = "";
    dato.value= "";
});

// Esta funcion es para agregar los planetas
function agregarPlaneta(nom, info){

    // Los Items
    const li = document.createElement("li");

    // La descripcion
    const span = document.createElement("span");
    span.textContent = `${nom} 🌎 - ${info}`;
    
    //Boton para eliminar los planetas

    const btnDel = document.createElement("button");
    btnDel.textContent = "Eliminar 🗑";
    btnDel.addEventListener("click", () => {
    if (confirm("¿Estás seguro de eliminar?")) {
        lista.removeChild(li);
        total--;
        actualizarContador();
    }
});

    li.appendChild(span);
    li.appendChild(btnDel);
    lista.appendChild(li);
    total++;
    actualizarContador();
}

//mostrar  / ocultar lista

toggle.addEventListener("click", () => {
    lista.style.display = lista.style.display === "none" ? "block" : "none"
});

// actualizar el contador
function actualizarContador(){
    contador.textContent = `${total} ${total === 1 ? "Planeta" : "Planetas"}`;
}