import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css']
})
export class ProdutosComponent {
  produtos = [
    { nome: 'Fantasia Homem-Aranha', preco: 159.90, imagem: 'assets/aranha.webp' },
    { nome: 'Fantasia Naruto', preco: 189.90, imagem: 'assets/na.webp' },
    { nome: 'Fantasia Mulher-Maravilha', preco: 199.90, imagem: 'assets/mulhr.webp' },
    { nome: 'Fantasia Batman', preco: 219.90, imagem: 'assets/ok.webp' }
  ];

  carrinho: any[] = [];

  constructor(private router: Router) {}

  // ✅ Adiciona produto ao carrinho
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

  // ✅ Compra direta com verificação de login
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

  // ✅ Ir para o carrinho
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
