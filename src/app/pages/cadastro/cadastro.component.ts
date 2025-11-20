import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/service/auth.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent {
  usuario = { nome: '', email: '', senha: '' };

  constructor(private auth: AuthService, private router: Router) {}

  cadastrarUsuario(form: NgForm) {
    if (form.invalid) {
      alert('Preencha nome, e-mail e senha.');
      return;
    }

    // ✅ apenas “registra” localmente (mock) e NÃO loga
    localStorage.setItem('ultimoCadastro', JSON.stringify(this.usuario));

    // ✅ guarda o e-mail para pré-preencher o login
    this.auth.setPreAuthEmail(this.usuario.email);

    alert('Cadastro concluído! Faça login para continuar.');
    this.router.navigate(['/login']);
  }
}
