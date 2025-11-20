import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {
  private carrinho: any[] = [];

  getCarrinho() {
    return this.carrinho;
  }

  adicionar(produto: any) {
    this.carrinho.push(produto);
  }

  remover(index: number) {
    this.carrinho.splice(index, 1);
  }

  limpar() {
    this.carrinho = [];
  }

  getTotal() {
    return this.carrinho.reduce((total, item) => total + item.preco, 0);
  }
}
