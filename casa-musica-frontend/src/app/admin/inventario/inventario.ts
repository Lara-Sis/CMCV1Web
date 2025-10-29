import { Component, inject } from '@angular/core'; 
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; 

// 1. Importamos el servicio que acabamos de crear
// (Usamos ../inventario porque el archivo se llama inventario.ts)
import { InventarioService } from '../inventario'; // <--- ¡RUTA CORREGIDA!

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule 
  ],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css'
})
export class Inventario { 

  public productos: any[] = [];
  private inventarioService = inject(InventarioService);

  constructor() {
    this.productos = this.inventarioService.getInventario();
  }
}