import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usuarioLogado: any = null;

  // ===========================================================
  // 🔹 LOGIN / AUTENTICAÇÃO
  // ===========================================================
  login(email: string, senha: string): boolean {
    // 1️⃣ Verifica admin fixo
    if (email === 'admin@admin.com' && senha === '123456') {
      localStorage.setItem('usuarioLogado', JSON.stringify({ email, role: 'admin' }));
      return true;
    }

    // 2️⃣ Verifica usuário fixo de teste
    if (email === 'usuario@teste.com' && senha === '123456') {
      localStorage.setItem('usuarioLogado', JSON.stringify({ email, role: 'usuario' }));
      return true;
    }

    // 3️⃣ Verifica usuários cadastrados manualmente
    const ultimoCadastro = localStorage.getItem('ultimoCadastro');
    if (ultimoCadastro) {
      const usuario = JSON.parse(ultimoCadastro);
      if (usuario.email === email && usuario.senha === senha) {
        localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
        return true;
      }
    }

    return false;
  }

  // ===========================================================
  // 🔹 REGISTRO
  // ===========================================================
  registrarEAutenticar(usuario: any): boolean {
    if (usuario.email && usuario.senha) {
      localStorage.setItem('ultimoCadastro', JSON.stringify(usuario)); // 🔹 salva cadastro
      return true;
    }
    return false;
  }

  logout(): void {
    this.usuarioLogado = null;
    localStorage.removeItem('usuarioLogado');
    localStorage.removeItem('preAuthEmail');
  }

  // ===========================================================
  // 🔹 DADOS DO USUÁRIO
  // ===========================================================
  getUsuario(): any {
    const u = localStorage.getItem('usuarioLogado');
    return u ? JSON.parse(u) : null;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('usuarioLogado');
  }

  estaLogado(): boolean {
    return this.isLoggedIn();
  }

  isAdmin(): boolean {
    const user = this.getUsuario();
    return user && user.role === 'admin';
  }

  // ===========================================================
  // 🔹 E-MAIL PRÉ-CADASTRO (para redirecionamento entre telas)
  // ===========================================================
  setPreAuthEmail(email: string): void {
    localStorage.setItem('preAuthEmail', email);
  }

  getPreAuthEmail(): string | null {
    return localStorage.getItem('preAuthEmail');
  }

  clearPreAuthEmail(): void {
    localStorage.removeItem('preAuthEmail');
  }
}
