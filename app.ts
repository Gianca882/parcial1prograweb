interface Empleado {
    nit: string;
    nombre: string;
    apellido: string;
    fechaNacimiento: string;
}

const empleados: Empleado[] = [];

const form = document.getElementById('registroForm') as HTMLFormElement;
const listaEmpleados = document.getElementById('listaEmpleados') as HTMLUListElement;

form.addEventListener('submit', (event: Event) => {
    event.preventDefault(); 

    const nit = (document.getElementById('nit') as HTMLInputElement).value.trim();
    const nombre = (document.getElementById('nombre') as HTMLInputElement).value.trim();
    const apellido = (document.getElementById('apellido') as HTMLInputElement).value.trim();
    const fechaNacimiento = (document.getElementById('fechaNacimiento') as HTMLInputElement).value;

    if (!nit || !nombre || !apellido || !fechaNacimiento) {
        alert("Error: Todos los campos son obligatorios.");
        return;
    }

    if (nit.length < 5) {
        alert("Error: El NIT ingresado es demasiado corto.");
        return;
    }

    const nuevoEmpleado: Empleado = { nit, nombre, apellido, fechaNacimiento };
    empleados.push(nuevoEmpleado);

    renderizarLista();
    
    form.reset();
});

function renderizarLista(): void {
    listaEmpleados.innerHTML = ''; 

    empleados.forEach((emp, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. NIT: ${emp.nit} | ${emp.nombre} ${emp.apellido} | Nacimiento: ${emp.fechaNacimiento}`;
        listaEmpleados.appendChild(li);
    });
}