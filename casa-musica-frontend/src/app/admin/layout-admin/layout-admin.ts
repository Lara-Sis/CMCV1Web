import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; // <-- 1. Importa Router
import { AuthService } from '../../services/auth'; // <-- 2. Importa AuthService

@Component({
  selector: 'app-layout-admin',
  standalone: true, 
  imports: [
    RouterModule 
  ],
  templateUrl: './layout-admin.html',
  styleUrl: './layout-admin.css'
})
export class LayoutAdmin { 

  // 3. Inyecta los servicios
  private authService = inject(AuthService);
  private router = inject(Router);

  // 4. Crea la función de logout
  logout() {
    this.authService.logout();
    this.router.navigate(['/']); // Redirige al inicio (tienda)
  }
}