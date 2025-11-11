import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from './storage.service';
import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USERS_KEY = 'usuarios';
  private readonly CURRENT_USER_KEY = 'usuarioActual';

  constructor(
    private storage: StorageService,
    private router: Router
  ) { }

  // Registrar nuevo usuario
  register(usuario: Usuario): boolean {
    const usuarios = this.storage.getItem(this.USERS_KEY) || [];
    
    // Verificar si el usuario ya existe
    const existe = usuarios.find((u: Usuario) => u.nombreUsuario === usuario.nombreUsuario);
    if (existe) {
      return false;
    }

    // Generar ID único
    usuario.id = Date.now().toString();
    
    // Agregar usuario
    usuarios.push(usuario);
    this.storage.setItem(this.USERS_KEY, usuarios);
    
    return true;
  }

  // Iniciar sesión
  login(nombreUsuario: string, password: string): boolean {
    const usuarios = this.storage.getItem(this.USERS_KEY) || [];
    const usuario = usuarios.find((u: Usuario) => 
      u.nombreUsuario === nombreUsuario && u.password === password
    );

    if (usuario) {
      // Guardar usuario actual
      this.storage.setItem(this.CURRENT_USER_KEY, usuario);
      return true;
    }
    
    return false;
  }

  // Cerrar sesión
  logout(): void {
    this.storage.removeItem(this.CURRENT_USER_KEY);
    this.router.navigate(['/login']);
  }

  // Obtener usuario actual
  getCurrentUser(): Usuario | null {
    return this.storage.getItem(this.CURRENT_USER_KEY);
  }

  // Verificar si está autenticado
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }
}