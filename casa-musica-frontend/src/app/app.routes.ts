import { Routes } from '@angular/router';

// Imports de Admin
import { LayoutAdmin } from './admin/layout-admin/layout-admin';
import { Dashboard } from './admin/dashboard/dashboard';
import { Inventario } from './admin/inventario/inventario';
import { ProductoForm } from './admin/producto-form/producto-form';

// Imports de la Tienda
import { LayoutCliente } from './public/layout-cliente/layout-cliente';
import { Catalogo } from './public/catalogo/catalogo';
import { ProductoDetalle } from './public/producto-detalle/producto-detalle';
import { Carrito } from './public/carrito/carrito';

import { Inicio } from './public/inicio/inicio';
import { Ayuda } from './public/ayuda/ayuda';
import { Contacto } from './public/contacto/contacto';
import { Login } from './public/login/login';
import { Perfil } from './public/perfil/perfil';
import { Reportes } from './admin/reportes/reportes';

export const routes: Routes = [

  
  {
    path: '', // La raíz (localhost:4200)
    component: LayoutCliente, 
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      
      { path: '', component: Inicio }, // <--- AHORA ES LA PÁGINA PRINCIPAL
      { path: 'catalogo', component: Catalogo }, // <--- AHORA TIENE SU PROPIA RUTA
      { path: 'producto/:sku', component: ProductoDetalle },
      { path: 'carrito', component: Carrito },
      { path: 'ayuda', component: Ayuda }, // <--- NUEVA
      { path: 'contacto', component: Contacto },
      { path: 'login', component: Login },
      { path: 'perfil', component: Perfil },
      { path: 'reportes', component: Reportes }

    ]
  },

  {
    path: 'admin',
    component: LayoutAdmin, 
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'inventario', component: Inventario },
      { path: 'inventario/nuevo', component: ProductoForm },
      { path: 'inventario/editar/:sku', component: ProductoForm },
      { path: 'reportes', component: Reportes }
    ]
  },

  // --- 3. BORRA CUALQUIER OTRA REDIRECCIÓN ---
  // Asegúrate de que no exista esta línea:
  // { path: '', redirectTo: 'admin/dashboard', pathMatch: 'full' }, 
];