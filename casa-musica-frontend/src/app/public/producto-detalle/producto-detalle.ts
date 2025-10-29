import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router'; 
import { CommonModule } from '@angular/common'; 
import { InventarioService } from '../../admin/inventario'; 

// 1. IMPORTA EL NUEVO SERVICIO DE CARRITO
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [ CommonModule, RouterModule ],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css'
})
export class ProductoDetalle implements OnInit { 

  private route = inject(ActivatedRoute);
  private inventarioService = inject(InventarioService);

  // 2. INYECTA EL SERVICIO DE CARRITO
  private carritoService = inject(CarritoService); 

  public producto: any | undefined;

  ngOnInit(): void {
    const sku = this.route.snapshot.paramMap.get('sku');
    if (sku) {
      this.producto = this.inventarioService.getProductoPorSku(sku);
    }
  }

  // 3. CREA LA FUNCIÓN PARA AÑADIR AL CARRITO
  agregarAlCarrito() {
    if (this.producto) {
      this.carritoService.agregarAlCarrito(this.producto);
      alert('¡Producto añadido al carrito!'); // (Alerta temporal)
    }
  }
}