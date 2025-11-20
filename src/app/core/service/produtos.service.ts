import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProdutosService {

  produtos = [
    { id: 1, nome: 'Fantasia Homem-Aranha', preco: 159.90, imagem: 'assets/aranha.webp' },
    { id: 2, nome: 'Fantasia Enrolados', preco: 189.90, imagem: 'assets/p.webp' },
    { id: 3, nome: 'Fantasia Woody e Jessie', preco: 199.90, imagem: 'assets/je.png' },
    { id: 4, nome: 'Fantasia Batman', preco: 120.90, imagem: 'assets/ok.webp' }
  ];

  constructor() {}

  getProdutos() {
    return this.produtos;
  }

  adicionarProduto(produto: any) {
    produto.id = Date.now(); // Gera ID único
    this.produtos.push(produto);
  }

  excluirProduto(id: number) {
    this.produtos = this.produtos.filter(p => p.id !== id);
  }
}
