import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/service/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  senha: string = '';

  constructor(private auth: AuthService, private router: Router) {}

  login(): void {
    const sucesso = this.auth.login(this.email, this.senha);

    if (sucesso) {
      const user = this.auth.getUsuario();

      if (user && user.role === 'admin') {
        // 👑 Admin → vai pra área de vendas
        alert('Bem-vindo, administrador!');
        this.router.navigate(['/admin/vendas']);
      } else {
        // 👤 Usuário comum → vai pra home
        alert('Login realizado com sucesso!');
        this.router.navigate(['/']);
      }
    } else {
      alert('E-mail ou senha incorretos!');
    }
  }
}
