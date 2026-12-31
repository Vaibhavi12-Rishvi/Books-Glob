import { DOCUMENT, Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EMPTY, Observable, defer, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API } from '../constants/api-endpoints.const';
import { OtpVerifyRequest, RegisterRequest, SocialProvider } from '../../models/auth.model';
import { LoginRequest, LoginResponse } from '../../models/user.model';
import { ApiBaseService } from './api-base.service';
import { AuthService } from './auth.service';
import { LanguageService } from './language.service';
import { NotificationService } from './notification.service';

/**
 * Every request made by the public auth screens. While `environment.authConnected`
 * is false nothing is sent: the user gets a "design preview" notice instead, and the
 * returned observable completes without emitting (no fake success).
 */
@Injectable({ providedIn: 'root' })
export class AccountService {
  private readonly http = inject(HttpClient);
  private readonly api = inject(ApiBaseService);
  private readonly auth = inject(AuthService);
  private readonly i18n = inject(LanguageService);
  private readonly notify = inject(NotificationService);
  private readonly document = inject(DOCUMENT);

  readonly connected: boolean = environment.authConnected;

  login(body: LoginRequest, remember: boolean): Observable<LoginResponse> {
    return this.guard(this.auth.login(body, remember));
  }

  adminLogin(body: LoginRequest): Observable<LoginResponse> {
    return this.guard(this.auth.login(body, false, API.auth.adminLogin));
  }

  register(body: RegisterRequest): Observable<void> {
    return this.guard(this.post<void>(API.auth.register, body));
  }

  requestOtp(mobile: string): Observable<void> {
    return this.guard(this.post<void>(API.auth.otpRequest, { mobile }));
  }

  verifyOtp(body: OtpVerifyRequest): Observable<LoginResponse> {
    return this.guard(
      this.post<LoginResponse>(API.auth.otpVerify, body).pipe(
        tap((res) => this.auth.setSession(res.accessToken, res.user)),
      ),
    );
  }

  forgotPassword(identifier: string): Observable<void> {
    return this.guard(this.post<void>(API.auth.forgotPassword, { identifier }));
  }

  /** OAuth is a full-page redirect: the backend sends the browser on to the provider. */
  socialLogin(provider: SocialProvider): Observable<never> {
    return this.guard(
      defer(() => {
        this.document.location.assign(`${this.api.url}${API.auth.social}/${provider}`);
        return EMPTY;
      }),
    );
  }

  private post<T>(path: string, body: unknown): Observable<T> {
    return this.http.post<T>(this.api.url + path, body);
  }

  private guard<T>(request: Observable<T>): Observable<T> {
    return defer(() => {
      if (this.connected) return request;
      this.notify.info(this.i18n.t().previewMessage, this.i18n.t().previewTitle);
      return EMPTY;
    });
  }
}
