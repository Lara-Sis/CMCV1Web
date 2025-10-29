import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // (Lo añadimos por si acaso)

@Component({
  selector: 'app-dashboard',
  standalone: true, // <-- La pieza clave
  imports: [
    CommonModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

}