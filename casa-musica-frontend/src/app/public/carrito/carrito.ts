import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Para *ngFor y | currency
import { RouterModule } from '@angular/router'; // <-- Para enlaces
import { Observable } from 'rxjs'; // <-- Para observables

// Importamos el servicio
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito {

  // Creamos una variable pública para el "stream" de datos del carrito
  public cartItems$: Observable<any[]>;

  private carritoService = inject(CarritoService);

  constructor() {
    // Asignamos el observable del servicio a nuestra variable
    this.cartItems$ = this.carritoService.cartItems$;
  }

  // (Aquí pondremos funciones para 'eliminar', 'aumentar', 'disminuir' en el futuro)
}