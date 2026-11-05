import { environment } from '../../environments/environment';

export interface ErrorVisible {
  /** Título corto para mostrar al usuario. */
  titulo: string;
  /** Qué pasó y qué hacer. */
  detalle: string;
  /** true si hay que volver a iniciar sesión. */
  sesion: boolean;
}

/**
 * Traduce un HttpErrorResponse a un mensaje que diga la causa real.
 * Solo el estado 0 significa de verdad "sin conexión"; el resto son respuestas del servidor.
 */
export function describirError(e: any): ErrorVisible {
  const status: number = e?.status ?? 0;
  const mensaje: string = typeof e?.error?.message === 'string' ? e.error.message : '';
  if (status === 0) {
    return { titulo: 'No se pudo contactar con el servidor', detalle: `Comprueba que el backend esté encendido en ${environment.apiUrl}.`, sesion: false };
  }
  if (status === 401) {
    return { titulo: 'Tu sesión venció', detalle: 'Las sesiones duran una hora. Vuelve a iniciar sesión para continuar.', sesion: true };
  }
  if (status === 403) {
    return { titulo: 'No tienes permiso', detalle: mensaje || 'Tu cuenta no puede ver esta sección.', sesion: false };
  }
  if (status === 404) {
    return { titulo: 'El servidor no tiene esta función', detalle: 'Reinicia el backend para cargar la última versión.', sesion: false };
  }
  if (status >= 500) {
    return { titulo: 'El servidor tuvo un problema', detalle: mensaje || 'Mira la consola del backend e inténtalo de nuevo.', sesion: false };
  }
  return { titulo: 'No se pudo completar la acción', detalle: mensaje || 'Inténtalo de nuevo.', sesion: false };
}
