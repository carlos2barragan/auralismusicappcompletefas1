import { describirError } from './http-error';

describe('describirError', () => {
  it('solo el estado 0 habla de conexión con el servidor', () => {
    expect(describirError({ status: 0 }).titulo).toContain('contactar');
    expect(describirError({ status: 500 }).titulo).not.toContain('contactar');
  });

  it('401 pide iniciar sesión de nuevo', () => {
    const r = describirError({ status: 401 });
    expect(r.sesion).toBeTrue();
    expect(r.titulo).toBe('Tu sesión venció');
  });

  it('403 usa el mensaje del servidor si existe', () => {
    expect(describirError({ status: 403, error: { message: 'Tu cuenta está suspendida.' } }).detalle).toBe('Tu cuenta está suspendida.');
    expect(describirError({ status: 403 }).detalle).toContain('no puede');
  });

  it('404 sugiere reiniciar el backend y 5xx muestra el mensaje del servidor', () => {
    expect(describirError({ status: 404 }).detalle).toContain('Reinicia');
    expect(describirError({ status: 500, error: { message: 'Error al listar' } }).detalle).toBe('Error al listar');
  });
});
