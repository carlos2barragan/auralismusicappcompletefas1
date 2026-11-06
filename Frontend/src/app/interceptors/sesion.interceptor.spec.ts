import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { sesionInterceptor } from './sesion.interceptor';
import { AuthService } from '../services/auth.service';
import { AlertService } from '../services/alert.service';

describe('sesionInterceptor', () => {
  let http: HttpClient;
  let ctrl: HttpTestingController;
  let auth: jasmine.SpyObj<AuthService>;
  let alert: jasmine.SpyObj<AlertService>;

  beforeEach(() => {
    auth = jasmine.createSpyObj('AuthService', ['isLogged', 'logout']);
    auth.isLogged.and.returnValue(true);
    alert = jasmine.createSpyObj('AlertService', ['notify']);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([sesionInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: auth },
        { provide: AlertService, useValue: alert },
      ],
    });
    http = TestBed.inject(HttpClient);
    ctrl = TestBed.inject(HttpTestingController);
  });
  afterEach(() => ctrl.verify());

  it('cierra la sesión cuando una ruta protegida responde 401', () => {
    http.get('http://x/Api/admin/resumen').subscribe({ error: () => {} });
    ctrl.expectOne(() => true).flush({ message: 'Token no válido.' }, { status: 401, statusText: 'Unauthorized' });
    expect(auth.logout).toHaveBeenCalled();
    expect(alert.notify).toHaveBeenCalled();
  });

  it('no toca el 401 del login (contraseña incorrecta)', () => {
    http.post('http://x/Api/login', {}).subscribe({ error: () => {} });
    ctrl.expectOne(() => true).flush({ message: 'Credenciales' }, { status: 401, statusText: 'Unauthorized' });
    expect(auth.logout).not.toHaveBeenCalled();
  });

  it('un 500 en una ruta protegida no cierra la sesión', () => {
    http.get('http://x/Api/admin/resumen').subscribe({ error: () => {} });
    ctrl.expectOne(() => true).flush({}, { status: 500, statusText: 'Server Error' });
    expect(auth.logout).not.toHaveBeenCalled();
  });
});
