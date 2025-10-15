import { Email } from '../value-objects/Email';

/**
 * Entidad Empleado del dominio
 * Representa un empleado del taller de costura
 */
export class Empleado {
  private readonly id: string;
  private readonly nombre: string;
  private readonly email: Email;
  private readonly telefono?: string;
  private readonly especialidad?: string;
  private readonly activo: boolean;

  constructor(
    id: string,
    nombre: string,
    email: Email,
    telefono?: string,
    especialidad?: string,
    activo: boolean = true
  ) {
    this.validateInput(id, nombre);
    
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.telefono = telefono;
    this.especialidad = especialidad;
    this.activo = activo;
  }

  private validateInput(id: string, nombre: string): void {
    if (!id || id.trim().length === 0) {
      throw new Error('ID del empleado es requerido');
    }
    if (!nombre || nombre.trim().length === 0) {
      throw new Error('Nombre del empleado es requerido');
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

  getEspecialidad(): string | undefined {
    return this.especialidad;
  }

  isActivo(): boolean {
    return this.activo;
  }

  puedeSerAsignado(): boolean {
    return this.activo;
  }

  equals(other: Empleado): boolean {
    return this.id === other.id;
  }

  toString(): string {
    const status = this.activo ? 'Activo' : 'Inactivo';
    return `${this.nombre} - ${status}`;
  }
}
