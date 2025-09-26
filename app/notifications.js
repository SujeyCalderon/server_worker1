export const estadosImagenes = {
    Feliz: 'images/feliz.png',
    Enojado: 'images/enojado.png',
    Triste: 'images/Triste.png',
    Miedo: 'images/Miedo.png',
    Estresado: 'images/estresado.png',
    Ansioso: 'images/ansioso.png'
};

export function solicitarPermiso() {
    if ('Notification' in window && navigator.serviceWorker) {
        Notification.requestPermission().then(permission => 
            console.log('Permiso de notificaciones:', permission)
        );
    }
}

export function notificarRegistro(estado, fecha) {
    if (Notification.permission === 'granted') {
        navigator.serviceWorker.getRegistration().then(reg => {
            if (reg) {
                reg.showNotification('¡Estado guardado!', {
                    body: `Tu estado "${estado}" del ${fecha} se guardó correctamente.`,
                    icon: estadosImagenes[estado] || 'images/feliz.png'
                });
            }
        });
    }
}

export function notificarEliminacion() {
    if (Notification.permission === 'granted') {
        navigator.serviceWorker.getRegistration().then(reg => {
            if (reg) {
                reg.showNotification('Estado eliminado', {
                    body: 'Tu estado fue eliminado correctamente.',
                    icon: 'images/feliz.png'
                });
            }
        });
    }
}
