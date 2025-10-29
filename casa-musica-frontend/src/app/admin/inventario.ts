import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InventarioService { // <-- El nombre de la CLASE sigue siendo "InventarioService"

  constructor() { }

  // Función que simula traer datos de la base de datos
  getInventario() {
    return [
      { sku: 'FEN-FA125', producto: 'Guitarra Acústica Fender FA-125', stock: 8, precio: 3500.00 },
      { sku: 'YAM-E373', producto: 'Teclado Yamaha PSR-E373', stock: 5, precio: 4200.00 },
      { sku: 'HOH-SP20', producto: 'Armónica Hohner Special 20', stock: 15, precio: 850.00 }
    ];
  }
  getProductoPorSku(sku: string) {
    // Obtenemos todos los productos
    const productos = this.getInventario();
    // Buscamos y devolvemos el que coincida
    return productos.find(p => p.sku === sku);
  }
}

