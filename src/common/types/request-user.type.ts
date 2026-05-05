// Minimal authenticated user object attached by JwtStrategy and read by controllers.
export interface RequestUser {
  id: number;
  email: string;
  name: string;
}
