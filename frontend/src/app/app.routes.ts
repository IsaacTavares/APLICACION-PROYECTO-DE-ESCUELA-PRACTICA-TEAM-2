import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { HistorialComponent } from './pages/historial/historial.component';

import { LoginComponent } from './pages/login/login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component')
            .then(m => m.DashboardComponent)
      },

      {
        path: 'historial/:id',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo', 'Bajas y lectura', 'Solo lectura'] },
        loadComponent: () =>
          import('./pages/historial/historial.component')
            .then(m => m.HistorialComponent)
      },

      {
        path: 'insumos',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo', 'Bajas y lectura', 'Solo lectura'] },
        loadComponent: () =>
          import('./pages/insumos/insumos.component')
            .then(m => m.InsumosComponent)
      },

      {
        path: 'usuarios',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo'] },
        loadComponent: () =>
          import('./pages/usuarios/usuarios.component')
            .then(m => m.UsuariosComponent)
      },

      {
        path: 'bajo-stock',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo'] },
        loadComponent: () =>
          import('./pages/low-stock/low-stock.component')
            .then(m => m.LowStockComponent)
      },

      {
        path: 'categorias',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo'] },
        loadComponent: () =>
          import('./pages/categorias/categorias.component')
            .then(m => m.CategoriasComponent)
      },

      {
        path: 'unidades',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo'] },
        loadComponent: () =>
          import('./pages/unidades/unidades.component')
            .then(m => m.UnidadesComponent)
      },

      {
        path: 'reportes',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo', 'Bajas y lectura'] },
        loadComponent: () =>
          import('./pages/reportes/reportes.component')
            .then(m => m.ReportesComponent)
      },

      {
        path: 'graficas',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo', 'Bajas y lectura', 'Solo lectura'] },
        loadComponent: () =>
          import('./pages/graficas/graficas.component')
            .then(m => m.GraficasComponent)
      },

      {
        path: 'proveedores',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo'] },
        loadComponent: () =>
          import('./pages/proveedores/proveedores.component')
            .then(m => m.ProveedoresComponent)
      },

      {
        path: 'movimientos',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo', 'Bajas y lectura', 'Solo lectura'] },
        loadComponent: () =>
          import('./pages/movimientos/movimientos.component')
            .then(m => m.MovimientosComponent)
      },

      {
        path: 'movimiento-insumos/:id',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo', 'Bajas y lectura'] },
        loadComponent: () =>
          import('./pages/movimiento-insumos/movimiento-insumos.component')
            .then(m => m.MovimientoInsumosComponent)
      },

      {
        path: 'movimiento-detalle/:id',
        canActivate: [roleGuard],
        data: { roles: ['Acceso completo', 'Bajas y lectura', 'Solo lectura'] },
        loadComponent: () =>
          import('./pages/movimiento-detalle/movimiento-detalle.component')
            .then(m => m.MovimientoDetalleComponent)
      }

    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];