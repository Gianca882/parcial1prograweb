"use strict";
const empleados = [];
const form = document.getElementById('registroForm');
const listaEmpleados = document.getElementById('listaEmpleados');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nit = document.getElementById('nit').value.trim();
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const fechaNacimiento = document.getElementById('fechaNacimiento').value;
    if (!nit || !nombre || !apellido || !fechaNacimiento) {
        alert("Error: Todos los campos son obligatorios.");
        return;
    }
    if (nit.length < 5) {
        alert("Error: El NIT ingresado es demasiado corto.");
        return;
    }
    const nuevoEmpleado = { nit, nombre, apellido, fechaNacimiento };
    empleados.push(nuevoEmpleado);
    renderizarLista();
    form.reset();
});
function renderizarLista() {
    listaEmpleados.innerHTML = '';
    empleados.forEach((emp, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. NIT: ${emp.nit} | ${emp.nombre} ${emp.apellido} | Nacimiento: ${emp.fechaNacimiento}`;
        listaEmpleados.appendChild(li);
    });
}
