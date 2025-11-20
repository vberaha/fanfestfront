import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/service/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  usuarioLogado: any = null;

  categorias = [
    { nome: 'Moana', imagem: 'assets/pp.avif' },
    { nome: 'Bruxa', imagem: 'assets/w.avif' },
    { nome: 'Princesas', imagem: 'assets/so.webp' }
  ];

  produtosDestaque = [
    { nome: 'Fantasia Herois', preco: 159.9, imagem: 'assets/hero.png' },
    { nome: 'Fantasia Princesa Yasmin', preco: 189.9, imagem: 'assets/yasm.webp' },
    { nome: 'Fantasia Vampira', preco: 179.9, imagem: 'assets/vampir.webp' }
  ];

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.usuarioLogado = this.auth.getUsuario();
  }

  logout(): void {
    this.auth.logout();
    alert('Você saiu da sua conta!');
    this.router.navigate(['/login']);
  }

  comprarProduto(produto: any): void {
    if (!this.usuarioLogado) {
      alert('Você precisa estar cadastrado e logado para comprar!');
      this.router.navigate(['/cadastro']);
      return;
    }
    alert(`Produto comprado: ${produto.nome}`);
  }

  adicionarAoCarrinho(produto: any): void {
    if (!this.usuarioLogado) {
      alert('Você precisa estar logado para adicionar ao carrinho!');
      this.router.navigate(['/login']);
      return;
    }
    alert(`${produto.nome} foi adicionado ao carrinho!`);
  }
}
