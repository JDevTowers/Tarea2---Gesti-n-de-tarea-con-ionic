import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { ClientesService } from '../../services/clientes.service';
import { AuthService } from '../../services/auth.service';
import { Cliente } from '../../models/cliente.model';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.page.html',
  styleUrls: ['./clientes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ClientesPage implements OnInit {
  clientes: Cliente[] = [];
  usuario: Usuario | null = null;
  showForm: boolean = false;
  isEditing: boolean = false;
  
  clienteForm: Cliente = {
    id: '',
    nombre: '',
    domicilio: '',
    telefono: '',
    correo: '',
    imagen: ''
  };

  constructor(
    private clientesService: ClientesService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    this.usuario = this.authService.getCurrentUser();
    this.loadClientes();
  }

  loadClientes() {
    this.clientes = this.clientesService.getClientes();
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  resetForm() {
    this.clienteForm = {
      id: '',
      nombre: '',
      domicilio: '',
      telefono: '',
      correo: '',
      imagen: ''
    };
    this.isEditing = false;
  }

  saveCliente() {
    if (this.isEditing) {
      this.clientesService.updateCliente(this.clienteForm.id, this.clienteForm);
    } else {
      this.clientesService.createCliente(this.clienteForm);
    }
    
    this.loadClientes();
    this.toggleForm();
  }

  editCliente(cliente: Cliente) {
    this.clienteForm = { ...cliente };
    this.isEditing = true;
    this.showForm = true;
  }

  deleteCliente(id: string) {
    if (confirm('¿Estás seguro de eliminar este cliente?')) {
      this.clientesService.deleteCliente(id);
      this.loadClientes();
    }
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  logout() {
    this.authService.logout();
  }
}