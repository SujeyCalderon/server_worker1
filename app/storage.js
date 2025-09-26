export function guardarRegistro(registro) {
    const registros = JSON.parse(localStorage.getItem('registros')) || [];
    registros.push(registro);
    localStorage.setItem('registros', JSON.stringify(registros));
}

export function obtenerRegistros() {
    return JSON.parse(localStorage.getItem('registros')) || [];
}

export function eliminarRegistro(id) {
    const registros = obtenerRegistros();
    const nuevos = registros.filter(r => r.id !== id);
    localStorage.setItem('registros', JSON.stringify(nuevos));
}
