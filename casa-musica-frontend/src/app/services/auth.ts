import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Un "transmisor" que guarda los datos del usuario.
  // Inicia como 'null' (nadie ha iniciado sesión).
  private userSubject = new BehaviorSubject<any | null>(null);

  // Un observable público para que los componentes (como el header)
  // puedan suscribirse y saber quién está logueado.
  public currentUser$ = this.userSubject.asObservable();

  constructor() { }

  // Función de Login
  login(nombre: string, tipo: 'Cliente' | 'Admin') {
    const usuario = {
      nombre: nombre,
      tipo: tipo
    };
    // Guardamos el usuario y notificamos a todos los suscriptores.
    this.userSubject.next(usuario);
  }

  // Función de Logout
  logout() {
    // Borramos al usuario y notificamos.
    this.userSubject.next(null);
  }
}