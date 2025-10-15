import { Talle } from '../value-objects/Talle';
import { Sexo } from '../value-objects/Sexo';
import { PrecioUnitario } from '../value-objects/PrecioUnitario';

/**
 * Entidad Prenda del dominio
 * Representa una prenda con sus características específicas
 */
export class Prenda {
  private readonly id: string;
  private readonly nombre: string;
  private readonly talle: Talle;
  private readonly sexo: Sexo;
  private readonly precioUnitario: PrecioUnitario;
  private readonly descripcion?: string;

  constructor(
    id: string,
    nombre: string,
    talle: Talle,
    sexo: Sexo,
    precioUnitario: PrecioUnitario,
    descripcion?: string
  ) {
    this.validateInput(id, nombre);
    
    this.id = id;
    this.nombre = nombre;
    this.talle = talle;
    this.sexo = sexo;
    this.precioUnitario = precioUnitario;
    this.descripcion = descripcion;
  }

  private validateInput(id: string, nombre: string): void {
    if (!id || id.trim().length === 0) {
      throw new Error('ID de la prenda es requerido');
    }
    if (!nombre || nombre.trim().length === 0) {
      throw new Error('Nombre de la prenda es requerido');
    }
  }

  getId(): string {
    return this.id;
  }

  getNombre(): string {
    return this.nombre;
  }

  getTalle(): Talle {
    return this.talle;
  }

  getSexo(): Sexo {
    return this.sexo;
  }

  getPrecioUnitario(): PrecioUnitario {
    return this.precioUnitario;
  }

  getDescripcion(): string | undefined {
    return this.descripcion;
  }

  calcularPrecioTotal(cantidad: number): number {
    return this.precioUnitario.multiply(cantidad);
  }

  equals(other: Prenda): boolean {
    return this.id === other.id;
  }

  toString(): string {
    return `${this.nombre} - Talle ${this.talle.toString()} - ${this.sexo.toString()}`;
  }
}
