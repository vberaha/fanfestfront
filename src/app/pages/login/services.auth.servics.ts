import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usuarioAutenticado = false;

  // Simulação de login com dados fixos
  login(email: string, senha: string): boolean {
    if (email === 'admin@admin.com' && senha === '123456') {
      this.usuarioAutenticado = true;
      return true;
    }
    return false;
  }

  // Verifica se o usuário está autenticado
  isAutenticado(): boolean {
    return this.usuarioAutenticado;
  }

  // Encerra a sessão
  logout(): void {
    this.usuarioAutenticado = false;
  }
}
