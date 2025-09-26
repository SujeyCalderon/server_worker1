import { guardarRegistro } from './storage.js';
import { notificarRegistro } from './notifications.js';
import { mostrarCards } from './dom.js';

const form = document.getElementById('estadoForm');

export function iniciarFormulario() {
    form.addEventListener('submit', e => {
        e.preventDefault();

        const estado = document.getElementById('estado').value;
        const fecha = document.getElementById('fecha').value;
        const texto = document.getElementById('texto').value;
        const id = Date.now();

        const registro = { id, estado, fecha, texto };
        guardarRegistro(registro);

        mostrarCards();
        form.reset();
        notificarRegistro(estado, fecha);
        
        // Verifica si el navegador soporta Service Workers y Background Sync
        if ('serviceWorker' in navigator && 'SyncManager' in window) {
            navigator.serviceWorker.ready.then(reg =>
                reg.sync.register('sync-registros')
                    .then(() => console.log('Background Sync registrado'))
            );
        }
    });
}
