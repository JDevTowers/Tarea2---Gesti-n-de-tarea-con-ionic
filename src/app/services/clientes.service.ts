import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Cliente } from '../models/cliente.model';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private readonly CLIENTES_KEY = 'clientes';

  constructor(private storage: StorageService) { }

  // Obtener todos los clientes
  getClientes(): Cliente[] {
    return this.storage.getItem(this.CLIENTES_KEY) || [];
  }

  // Obtener un cliente por ID
  getClienteById(id: string): Cliente | undefined {
    const clientes = this.getClientes();
    return clientes.find(c => c.id === id);
  }

  // Crear cliente
  createCliente(cliente: Cliente): void {
    cliente.id = Date.now().toString();
    const clientes = this.getClientes();
    clientes.push(cliente);
    this.storage.setItem(this.CLIENTES_KEY, clientes);
  }

  // Actualizar cliente
  updateCliente(id: string, clienteActualizado: Cliente): boolean {
    const clientes = this.getClientes();
    const index = clientes.findIndex(c => c.id === id);
    
    if (index !== -1) {
      clientes[index] = { ...clienteActualizado, id };
      this.storage.setItem(this.CLIENTES_KEY, clientes);
      return true;
    }
    
    return false;
  }

  // Eliminar cliente
  deleteCliente(id: string): boolean {
    const clientes = this.getClientes();
    const nuevosClientes = clientes.filter(c => c.id !== id);
    
    if (clientes.length !== nuevosClientes.length) {
      this.storage.setItem(this.CLIENTES_KEY, nuevosClientes);
      return true;
    }
    
    return false;
  }
}