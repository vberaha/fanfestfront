import { Component } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import { Router } from '@angular/router';
import localePt from '@angular/common/locales/pt'

registerLocaleData(localePt);
@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css']
})
export class ProdutosComponent {

  // ⭐ AGORA COM O SEU ARRAY NOVO
  produtos = [
    { nome: 'Fantasia Homem-Aranha', preco: 159.90, imagem: 'assets/aranha.webp' },
    { nome: 'Fantasia Enrolados', preco: 189.90, imagem: 'assets/p.webp' },
    { nome: 'Fantasia Woody e Jessie', preco: 199.90, imagem: 'assets/je.png' },
    { nome: 'Fantasia Batman', preco: 120.90, imagem: 'assets/ok.webp' }
  ];

  carrinho: any[] = [];

  constructor(private router: Router) {}
  // ➕ Adicionar ao carrinho
  adicionarAoCarrinho(produto: any) {
    const logado = localStorage.getItem('usuarioLogado');

    if (!logado) {
      alert('Você precisa se cadastrar antes de adicionar produtos!');
      this.router.navigate(['/cadastro']);
    } else {
      this.carrinho.push(produto);
      localStorage.setItem('carrinho', JSON.stringify(this.carrinho));
      alert(`"${produto.nome}" foi adicionado ao carrinho!`);
    }
  }

  // 🛒 Comprar agora
  comprarProduto(produto: any) {
    const logado = localStorage.getItem('usuarioLogado');

    if (!logado) {
      alert('Você precisa se cadastrar antes de comprar!');
      this.router.navigate(['/cadastro']);
    } else {
      alert(`Você comprou: ${produto.nome}!`);
      this.router.navigate(['/']);
    }
  }

  // 📦 Ir para o carrinho
  irParaCarrinho() {
    const logado = localStorage.getItem('usuarioLogado');

    if (!logado) {
      alert('Você precisa estar logado para ver o carrinho!');
      this.router.navigate(['/login']);
    } else {
      this.router.navigate(['/carrinho']);
    }
  }
}
