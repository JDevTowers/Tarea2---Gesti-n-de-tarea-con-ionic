import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonButtons,
  IonBackButton,
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent,
  IonList,
  IonItem, 
  IonLabel,
  IonInput, 
  IonButton, 
  IonText 
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText
  ]
})
export class RegisterPage {
  usuario: Usuario = {
    id: '',
    nombreUsuario: '',
    password: '',
    nombreTienda: '',
    imagenTienda: ''
  };
  confirmPassword: string = '';
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  register() {
    if (!this.usuario.nombreUsuario || !this.usuario.password || 
        !this.usuario.nombreTienda || !this.usuario.imagenTienda) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    if (this.usuario.password !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden';
      return;
    }

    if (this.usuario.password.length < 6) {
      this.errorMessage = 'La contraseña debe tener al menos 6 caracteres';
      return;
    }

    const success = this.authService.register(this.usuario);
    
    if (success) {
      this.successMessage = 'Registro exitoso. Redirigiendo al login...';
      this.errorMessage = '';
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 2000);
    } else {
      this.errorMessage = 'El usuario ya existe';
      this.successMessage = '';
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}