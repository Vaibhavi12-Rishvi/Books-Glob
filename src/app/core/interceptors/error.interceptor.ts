import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const notify = inject(NotificationService);
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && auth.isAuthenticated()) {
        auth.logout();
        notify.error('Your session has expired. Please sign in again.');
      } else if (err.status === 0) {
        notify.error('Cannot reach the server. Check your connection.');
      } else if (err.status >= 500) {
        notify.error('Something went wrong on the server. Please try again.');
      } else if (err.status !== 401) {
        // 4xx: show the API's message. Features need no try/catch just to show a toast.
        notify.error(err.error?.message ?? 'The request could not be completed.');
      }
      return throwError(() => err);
    }),
  );
};
