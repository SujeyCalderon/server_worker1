import { iniciarFormulario } from './formHandler.js';
import { mostrarCards } from './dom.js';
import { solicitarPermiso } from './notifications.js';
import './menu.js';

document.addEventListener('DOMContentLoaded', () => {
    solicitarPermiso();
    mostrarCards();
    iniciarFormulario();

    // Verifica si el navegador soporta Service Workers
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // Registra el Service Worker que manejará la caché y otras funciones PWA
            navigator.serviceWorker.register('service-worker.js')
                .then(reg => console.log('Service Worker registrado:', reg))
                .catch(err => console.error('Error al registrar Service Worker:', err));
        });
    }
});
