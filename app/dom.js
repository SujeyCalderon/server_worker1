import { obtenerRegistros, eliminarRegistro } from './storage.js';
import { estadosImagenes, notificarEliminacion } from './notifications.js';

const cardsContainer = document.getElementById('cardsContainer');

export function mostrarCards() {
    cardsContainer.innerHTML = '';
    // Obtiene los registros guardados en localStorage
    const registros = obtenerRegistros();

    if (!registros.length) {
        cardsContainer.innerHTML = `
            <p style="color:#222; text-align:center; width:100%;">
                No hay estados guardados aún.
            </p>`;
        return;
    }

    // Recorre cada registro y crea su card correspondiente
    registros.forEach(reg => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${estadosImagenes[reg.estado] || 'images/feliz.png'}" alt="${reg.estado}">
            <h3>${reg.estado}</h3>
            <p>${reg.fecha}</p>
            <p>${reg.texto}</p>
            <button class="delete-btn" aria-label="Eliminar estado">
                <img src="images/borrar.png" alt="Eliminar">
            </button>
        `;

        const btn = card.querySelector('.delete-btn');
        btn.addEventListener('click', e => {
            e.stopPropagation();
            if (!confirm('¿Seguro(a) que deseas eliminar este estado?')) return;
            eliminarRegistro(reg.id);
            card.remove();
            notificarEliminacion();
        });

        cardsContainer.appendChild(card);
    });
}
