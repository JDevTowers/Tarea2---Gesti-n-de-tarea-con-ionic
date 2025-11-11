import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private readonly PRODUCTOS_KEY = 'productos';

  constructor(private storage: StorageService) { }

  // Obtener todos los productos
  getProductos(): Producto[] {
    return this.storage.getItem(this.PRODUCTOS_KEY) || [];
  }

  // Obtener un producto por ID
  getProductoById(id: string): Producto | undefined {
    const productos = this.getProductos();
    return productos.find(p => p.id === id);
  }

  // Crear producto
  createProducto(producto: Producto): void {
    producto.id = Date.now().toString();
    const productos = this.getProductos();
    productos.push(producto);
    this.storage.setItem(this.PRODUCTOS_KEY, productos);
  }

  // Actualizar producto
  updateProducto(id: string, productoActualizado: Producto): boolean {
    const productos = this.getProductos();
    const index = productos.findIndex(p => p.id === id);
    
    if (index !== -1) {
      productos[index] = { ...productoActualizado, id };
      this.storage.setItem(this.PRODUCTOS_KEY, productos);
      return true;
    }
    
    return false;
  }

  // Eliminar producto
  deleteProducto(id: string): boolean {
    const productos = this.getProductos();
    const nuevosProductos = productos.filter(p => p.id !== id);
    
    if (productos.length !== nuevosProductos.length) {
      this.storage.setItem(this.PRODUCTOS_KEY, nuevosProductos);
      return true;
    }
    
    return false;
  }
}