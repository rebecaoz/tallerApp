import { Prenda } from './Prenda';
import { Cantidad } from '../value-objects/Cantidad';

/**
 * Entidad DetallePedido del dominio
 * Representa una línea específica de un pedido con prenda y cantidad
 */
export class DetallePedido {
  private readonly id: string;
  private readonly prenda: Prenda;
  private readonly cantidad: Cantidad;

  constructor(id: string, prenda: Prenda, cantidad: Cantidad) {
    this.validateInput(id);
    
    this.id = id;
    this.prenda = prenda;
    this.cantidad = cantidad;
  }

  private validateInput(id: string): void {
    if (!id || id.trim().length === 0) {
      throw new Error('ID del detalle es requerido');
    }
  }

  getId(): string {
    return this.id;
  }

  getPrenda(): Prenda {
    return this.prenda;
  }

  getCantidad(): Cantidad {
    return this.cantidad;
  }

  calcularSubtotal(): number {
    return this.prenda.calcularPrecioTotal(this.cantidad.getValue());
  }

  equals(other: DetallePedido): boolean {
    return this.id === other.id;
  }

  toString(): string {
    return `${this.cantidad.getValue()} x ${this.prenda.toString()}`;
  }
}
