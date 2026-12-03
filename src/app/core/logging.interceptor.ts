import { HttpErrorResponse, HttpEvent, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';

/** Логує кожен HTTP-запит (метод, URL, статус, час) та помилки. */
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const started = performance.now();
  console.log(`[HTTP] → ${req.method} ${req.urlWithParams}`);

  return next(req).pipe(
    tap((event: HttpEvent<unknown>) => {
      if (event instanceof HttpResponse) {
        const ms = Math.round(performance.now() - started);
        console.log(`[HTTP] ← ${event.status} ${req.method} ${req.urlWithParams} (${ms} ms)`);
      }
    }),
    catchError((err: HttpErrorResponse) => {
      console.error(`[HTTP] ✖ ${req.method} ${req.urlWithParams}: ${err.status} ${err.message}`);
      return throwError(() => err);
    }),
  );
};
