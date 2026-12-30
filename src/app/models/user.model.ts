export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

export interface LoginRequest {
  /** Email address or 10-digit mobile number. */
  identifier: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}
