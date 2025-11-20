import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vendas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vendas.component.html',
  styleUrls: ['./vendas.component.css']
})
export class VendasComponent {
  resumo = [
    { titulo: 'Vendas hoje', valor: 'R$ 450,00' },
    { titulo: 'Vendas no mês', valor: 'R$ 6.320,00' },
    { titulo: 'Fantasias vendidas', valor: 37 },
    { titulo: 'Pedidos pendentes', valor: 3 },
  ];

  pedidos = [
    {
      id: 101,
      cliente: 'Kallry Vitória',
      itens: [
        { nome: 'Fantasia Homem-Aranha', qtd: 1 },
        { nome: 'Fantasia Naruto', qtd: 1 },
      ],
      total: 349.8,
      status: 'pago',
      data: new Date()
    },
    {
      id: 102,
      cliente: 'Paula Guedes',
      itens: [{ nome: 'Fantasia Batman', qtd: 1 }],
      total: 219.9,
      status: 'pendente',
      data: new Date()
    }
  ];

  maisVendidas = [
    { nome: 'Fantasia Homem-Aranha', quantidade: 12, total: 1918.8 },
    { nome: 'Fantasia Naruto', quantidade: 8, total: 1519.2 },
    { nome: 'Fantasia Mulher-Maravilha', quantidade: 6, total: 1199.4 }
  ];

  verPedido(pedido: any) {
    alert(`Pedido #${pedido.id}\nCliente: ${pedido.cliente}\nTotal: R$${pedido.total.toFixed(2)}`);
  }
}
