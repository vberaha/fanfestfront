import { Routes } from '@angular/router';

// 🌐 Páginas principais
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { ProdutosComponent } from './pages/produtos/produtos.component';
import { CarrinhoComponent } from './pages/carrinho/carrinho.component';


// 🔒 Admin + guard
import { AdminComponent } from './pages/admin/admin.component';
import { VendasComponent } from './pages/admin/vendas/vendas.component';
import { ProdutosAdminComponent } from './pages/admin/produtos-admin/produtos-admin.component';

import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'produtos', component: ProdutosComponent },
  { path: 'carrinho', component: CarrinhoComponent },



  // ==================== ÁREA ADMIN ====================
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'vendas', component: VendasComponent },

      // ✅ Rota de produtos do admin
      {
        path: 'produtos',
        component: ProdutosAdminComponent
      },

      // Se tiver usuários futuramente:
      // { path: 'usuarios', component: UsuariosAdminComponent }

      // Se tiver config futuramente:
      // { path: 'config', component: ConfigComponent }
    ]
  },

  // 🚫 Página não encontrada
  { path: '**', redirectTo: '' }
];
