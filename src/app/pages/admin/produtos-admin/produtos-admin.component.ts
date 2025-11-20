import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProdutosService } from '../../../core/service/produtos.service';

@Component({
  selector: 'app-produtos-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './produtos-admin.component.html',
  styleUrls: ['./produtos-admin.component.css']
})
export class ProdutosAdminComponent {

  novoProduto: any = {
    nome: '',
    preco: null,
    imagem: ''
  };

  constructor(public produtosService: ProdutosService) {}

  adicionar(): void {
    // 🔒 Validação simples
    if (!this.novoProduto.nome.trim() ||
        this.novoProduto.preco === null ||
        !this.novoProduto.imagem.trim()) {

      alert('Preencha todos os campos antes de adicionar!');
      return;
    }

    // ➕ Adiciona via service
    this.produtosService.adicionarProduto({ ...this.novoProduto });

    alert('Produto adicionado com sucesso!');

    // 🧹 Limpa o formulário
    this.novoProduto = {
      nome: '',
      preco: null,
      imagem: ''
    };
  }

  excluir(id: number): void {
    this.produtosService.excluirProduto(id);
    alert('Produto removido!');
  }
}
