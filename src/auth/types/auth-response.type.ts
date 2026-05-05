// Public auth shape returned to clients. Password hashes intentionally never appear in these types.
export interface AuthUserResponse {
  id: number;
  email: string;
  name: string;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUserResponse;
}

export interface JwtPayload {
  sub: number;
  email: string;
  name: string;
}
