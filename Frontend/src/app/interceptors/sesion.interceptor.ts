import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { AlertService } from '../services/alert.service';

/** Rutas protegidas por token donde un 401 significa "la sesión venció". El login (que también responde 401) queda fuera. */
const PROTEGIDAS = ['/Api/admin', '/Api/notificaciones', '/Api/presencia', '/Api/seguir', '/Api/reportes'];

export const sesionInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const alert = inject(AlertService);
  return next(req).pipe(
    catchError((e: HttpErrorResponse) => {
      if (e.status === 401 && auth.isLogged() && PROTEGIDAS.some(p => req.url.includes(p))) {
        alert.notify('info', 'Tu sesión venció. Inicia sesión de nuevo.');
        auth.logout();
      }
      return throwError(() => e);
    }),
  );
};
