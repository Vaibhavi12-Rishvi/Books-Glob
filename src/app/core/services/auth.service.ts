import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { ApiBaseService } from './api-base.service';
import { StorageService } from './storage.service';
import { STORAGE_KEYS } from '../constants/storage-keys.const';
import { API } from '../constants/api-endpoints.const';
import { LoginRequest, LoginResponse, User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly storage = inject(StorageService);
  private readonly api = inject(ApiBaseService);

  readonly token = signal<string>(this.storage.get(STORAGE_KEYS.TOKEN) ?? '');
  readonly user = signal<User | null>(this.storage.getJson<User>(STORAGE_KEYS.USER));
  readonly isAuthenticated = computed(() => !!this.token());

  login(body: LoginRequest, remember = true, path: string = API.auth.login): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(this.api.url + path, body)
      .pipe(tap((res) => this.setSession(res.accessToken, res.user, remember)));
  }

  setSession(token: string, user: User, remember = true): void {
    this.storage.set(STORAGE_KEYS.TOKEN, token, remember);
    this.storage.setJson(STORAGE_KEYS.USER, user, remember);
    this.token.set(token);
    this.user.set(user);
  }

  hasRole(...roles: string[]): boolean {
    if (!roles.length) return true;
    const mine = this.user()?.roles ?? [];
    return roles.some((r) => mine.includes(r));
  }

  logout(): void {
    this.storage.remove(STORAGE_KEYS.TOKEN);
    this.storage.remove(STORAGE_KEYS.USER);
    this.token.set('');
    this.user.set(null);
    void this.router.navigate(['/login']);
  }
}
