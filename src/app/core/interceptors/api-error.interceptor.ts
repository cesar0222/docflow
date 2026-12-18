import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

/**
 * Interceptor basado en clase (registrado con HTTP_INTERCEPTORS en AppModule).
 * En la migración se convierte en un HttpInterceptorFn con withInterceptors().
 */
@Injectable()
export class ApiErrorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        const message =
          error.status === 0
            ? 'No se pudo conectar con la API. ¿Está corriendo "npm run api"?'
            : `Error ${error.status}: ${error.statusText}`;
        return throwError(() => new Error(message));
      }),
    );
  }
}
