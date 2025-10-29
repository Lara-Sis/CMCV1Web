import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router'; // <-- Importar Router
import { FormsModule } from '@angular/forms'; // <-- Importar FormsModule
import { AuthService } from '../../services/auth'; // <-- Importar nuestro servicio

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule // <-- Añadir FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  // Variables para guardar los datos del formulario
  public tipo: 'Cliente' | 'Admin' = 'Cliente'; // Valor por defecto
  public nombre: string = '';
  public contrasena: string = ''; // No la usaremos, pero la pedimos

  // Inyectamos los servicios
  private authService = inject(AuthService);
  private router = inject(Router); // Para navegar

  // Función que se llama al presionar "Aceptar"
  handleLogin() {
    if (!this.nombre) {
      alert('Por favor, ingresa un nombre.');
      return;
    }

    // 1. Llamamos al servicio de login
    this.authService.login(this.nombre, this.tipo);

    // 2. Redirigimos según el tipo
    if (this.tipo === 'Admin') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/']); // A la página de Inicio
    }
  }
}