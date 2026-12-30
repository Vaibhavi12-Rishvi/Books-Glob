import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { LanguageService } from '../services/language.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const notify = inject(NotificationService);
  const i18n = inject(LanguageService);
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && auth.isAuthenticated()) {
        auth.logout();
        notify.error(i18n.t().errSession);
      } else if (err.status === 0) {
        notify.error(i18n.t().errOffline);
      } else if (err.status >= 500) {
        notify.error(i18n.t().errServer);
      } else if (err.status !== 401) {
        // 4xx: show the API's message. Features need no try/catch just to show a toast.
        notify.error(err.error?.message ?? i18n.t().errRequest);
      }
      return throwError(() => err);
    }),
  );
};
