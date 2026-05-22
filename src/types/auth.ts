export interface User {
  usuario: string;
  rol: string;
  ciudad: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: User;
}