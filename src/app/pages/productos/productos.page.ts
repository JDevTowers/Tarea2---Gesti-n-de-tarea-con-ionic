import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { AuthService } from '../../services/auth.service';
import { Producto } from '../../models/producto.model';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ProductosPage implements OnInit {
  productos: Producto[] = [];
  usuario: Usuario | null = null;
  showForm: boolean = false;
  isEditing: boolean = false;
  
  productoForm: Producto = {
    id: '',
    nombre: '',
    descripcion: '',
    cantidad: 0,
    precioCosto: 0,
    precioVenta: 0,
    imagen: ''
  };

  constructor(
    private productosService: ProductosService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    this.usuario = this.authService.getCurrentUser();
    this.loadProductos();
  }

  loadProductos() {
    this.productos = this.productosService.getProductos();
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  resetForm() {
    this.productoForm = {
      id: '',
      nombre: '',
      descripcion: '',
      cantidad: 0,
      precioCosto: 0,
      precioVenta: 0,
      imagen: ''
    };
    this.isEditing = false;
  }

  saveProducto() {
    if (this.isEditing) {
      this.productosService.updateProducto(this.productoForm.id, this.productoForm);
    } else {
      this.productosService.createProducto(this.productoForm);
    }
    
    this.loadProductos();
    this.toggleForm();
  }

  editProducto(producto: Producto) {
    this.productoForm = { ...producto };
    this.isEditing = true;
    this.showForm = true;
  }

  deleteProducto(id: string) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productosService.deleteProducto(id);
      this.loadProductos();
    }
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  logout() {
    this.authService.logout();
  }
}