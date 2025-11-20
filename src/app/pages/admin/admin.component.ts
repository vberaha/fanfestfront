import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/service/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    // 🔒 Verifica se o usuário é admin
    if (!this.auth.isAdmin()) {
      alert('Acesso negado! Somente administradores podem entrar aqui.');
      this.router.navigate(['/']);
    }
  }

  logout() {
    this.auth.logout();
    alert('Você saiu do painel administrativo.');
    this.router.navigate(['/']);
  }
}
