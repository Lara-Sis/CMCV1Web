import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // <--- 1. Para el botón "Cancelar"

// 2. Importamos lo necesario para formularios (solo CommonModule por ahora)
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [
    CommonModule,    // <--- 3. AÑADE ESTO
    RouterModule   // <--- 4. AÑADE ESTO
  ],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.css'
})
export class ProductoForm { // (O ProductoFormComponent)

}