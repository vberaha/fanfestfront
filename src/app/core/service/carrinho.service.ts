import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CarrinhoService {
  private itens: any[] = [];

  adicionar(produto: any) {
    this.itens.push(produto);
    try {
      localStorage.setItem('carrinho', JSON.stringify(this.itens));
    } catch (e) {
      // ignore storage errors
    }
  }

  getItens(): any[] {
    if (this.itens && this.itens.length) return this.itens;
    try {
      const raw = localStorage.getItem('carrinho');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  limpar() {
    this.itens = [];
    try {
      localStorage.removeItem('carrinho');
    } catch (e) {}
  }
}
