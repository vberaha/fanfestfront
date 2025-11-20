import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Importa os pipes e diretivas

@Component({
  selector: 'app-carrinho',
  standalone: true,
  imports: [CommonModule], // ✅ Habilita o uso de currency, ngIf, ngFor etc.
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css']
})
export class CarrinhoComponent {
  carrinho: any[] = [];

  constructor() {
    // 🔹 Recupera o carrinho salvo no localStorage
    const itensSalvos = localStorage.getItem('carrinho');
    if (itensSalvos) {
      this.carrinho = JSON.parse(itensSalvos);
    }
  }

  // 🔹 Remove 1 item do carrinho
  removerDoCarrinho(index: number) {
    this.carrinho.splice(index, 1);
    localStorage.setItem('carrinho', JSON.stringify(this.carrinho));
  }

  // 🔹 Esvazia todo o carrinho
  esvaziarCarrinho() {
    this.carrinho = [];
    localStorage.removeItem('carrinho');
  }

  // 🔹 Calcula o total dos preços
  getTotal() {
    return this.carrinho.reduce((total, item) => total + item.preco, 0);
  }
}
