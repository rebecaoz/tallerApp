import type { Email } from '../value-objects/Email';

/**
 * Entidad Cliente del dominio
 * Representa un cliente del taller de costura
 */
export class Cliente {
  private readonly id: string;
  private readonly nombre: string;
  private readonly email: Email;
  private readonly telefono?: string;
  private readonly direccion?: string;

  constructor(
    id: string,
    nombre: string,
    email: Email,
    telefono?: string,
    direccion?: string
  ) {
    this.validateInput(id, nombre);
    
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.telefono = telefono;
    this.direccion = direccion;
  }

  private validateInput(id: string, nombre: string): void {
    if (!id || id.trim().length === 0) {
      throw new Error('ID del cliente es requerido');
    }
    if (!nombre || nombre.trim().length === 0) {
      throw new Error('Nombre del cliente es requerido');
    }
  }

  getId(): string {
    return this.id;
  }

  getNombre(): string {
    return this.nombre;
  }

  getEmail(): Email {
    return this.email;
  }

  getTelefono(): string | undefined {
    return this.telefono;
  }

  getDireccion(): string | undefined {
    return this.direccion;
  }

  equals(other: Cliente): boolean {
    return this.id === other.id;
  }

  toString(): string {
    return `${this.nombre} (${this.email.getValue()})`;
  }
}
