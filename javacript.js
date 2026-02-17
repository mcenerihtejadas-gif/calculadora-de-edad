
const form = document.getElementById('form-edad');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const dia = document.getElementById('dia');
    const mes = document.getElementById('mes');
    const anio = document.getElementById('anio');
    
    if (validarTodo(dia, mes, anio)) {
        calcularEdad(parseInt(dia.value), parseInt(mes.value), parseInt(anio.value));
    }
});

function validarTodo(d, m, a) {
    let esValido = true;
    const inputs = [d, m, a];
    
    inputs.forEach(input => {
        const padre = input.parentElement;
        if (!input.value) {
            marcarError(padre, "Este campo es requerido");
            esValido = false;
        } else {
            limpiarError(padre);
        }
    });

    if (esValido) {
        if (d.value > 31 || d.value < 1) { marcarError(d.parentElement, "Día no válido"); esValido = false; }
        if (m.value > 12 || m.value < 1) { marcarError(m.parentElement, "Mes no válido"); esValido = false; }
        if (a.value > new Date().getFullYear()) { marcarError(a.parentElement, "Debe ser en el pasado"); esValido = false; }
    }

    return esValido;
}

function marcarError(elemento, msg) {
    elemento.classList.add('invalid');
    elemento.querySelector('.error-text').innerText = msg;
}

function limpiarError(elemento) {
    elemento.classList.remove('invalid');
    elemento.querySelector('.error-text').innerText = "";
}

function calcularEdad(d, m, a) {
    const hoy = new Date();
    let fechaNacimiento = new Date(a, m - 1, d);

    let edadAnios = hoy.getFullYear() - fechaNacimiento.getFullYear();
    let edadMeses = hoy.getMonth() - fechaNacimiento.getMonth();
    let edadDias = hoy.getDate() - fechaNacimiento.getDate();

    if (edadDias < 0) {
        edadMeses--;
        const ultimoDiaMesAnterior = new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
        edadDias += ultimoDiaMesAnterior;
    }

    if (edadMeses < 0) {
        edadAnios--;
        edadMeses += 12;
    }

    animarNumero('res-anios', edadAnios);
    animarNumero('res-meses', edadMeses);
    animarNumero('res-dias', edadDias);
}

function animarNumero(id, final) {
    const obj = document.getElementById(id);
    let inicio = 0;
    const duracion = 20;
    const timer = setInterval(() => {
        if (inicio >= final) {
            obj.innerText = final;
            clearInterval(timer);
        } else {
            inicio++;
            obj.innerText = inicio;
        }
    }, duracion);
}