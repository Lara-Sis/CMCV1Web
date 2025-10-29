import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.html',
  // Usaremos el mismo CSS que la página de 'login'
  styleUrl: '../login/login.css' 
})
export class Perfil {
  // Nos suscribimos al observable del usuario
  public currentUser$: Observable<any | null>;
  private authService = inject(AuthService);

  constructor() {
    this.currentUser$ = this.authService.currentUser$;
  }
}