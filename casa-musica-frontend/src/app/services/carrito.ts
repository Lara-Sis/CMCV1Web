import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs'; // Herramienta para "transmitir" datos

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  // 1. Aquí guardamos la lista privada de productos
  private items: any[] = [];

  // 2. Este es el "transmisor" que notificará a otros componentes
  //    Inicia con un array vacío [].
  private cartItemsSubject = new BehaviorSubject<any[]>([]);

  // 3. Hacemos público el "transmisor" para que otros puedan suscribirse
  public cartItems$ = this.cartItemsSubject.asObservable();

  constructor() { }

  // 4. LA FUNCIÓN CLAVE: Añadir un producto al carrito
  agregarAlCarrito(producto: any) {

    // Buscamos si el producto ya está en el carrito
    const itemExistente = this.items.find(item => item.sku === producto.sku);

    if (itemExistente) {
      // Si ya existe, solo aumentamos la cantidad
      itemExistente.cantidad++;
    } else {
      // Si es nuevo, lo agregamos a la lista con cantidad 1
      this.items.push({ ...producto, cantidad: 1 });
    }

    // 5. Notificamos a todos los "suscriptores" (el header) que el carrito cambió
    this.cartItemsSubject.next(this.items);
  }

  // (En el futuro, aquí pondremos funciones como:
  // eliminarDelCarrito(sku)
  // vaciarCarrito()
  // )
}