import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiErrorInterceptor } from './api-error.interceptor';

describe('ApiErrorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        { provide: HTTP_INTERCEPTORS, useClass: ApiErrorInterceptor, multi: true },
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('explica cómo levantar la API cuando no hay conexión', (done) => {
    http.get('/api/documents').subscribe({
      error: (e: Error) => {
        expect(e.message).toContain('npm run api');
        done();
      },
    });
    httpMock.expectOne('/api/documents').error(new ProgressEvent('error'), { status: 0 });
  });

  it('incluye el código y el texto del error HTTP', (done) => {
    http.get('/api/documents/99').subscribe({
      error: (e: Error) => {
        expect(e.message).toBe('Error 404: Not Found');
        done();
      },
    });
    httpMock.expectOne('/api/documents/99').flush(null, { status: 404, statusText: 'Not Found' });
  });
});
