/**
 * Value Object para PrecioUnitario con validaciones de negocio
 * Garantiza que el precio sea positivo y válido
 */
export class PrecioUnitario {
  private readonly value: number;

  constructor(precio: number) {
    if (!this.isValid(precio)) {
      throw new Error('Precio unitario debe ser mayor a 0');
    }
    this.value = Math.round(precio * 100) / 100; // Redondear a 2 decimales
  }

  private isValid(precio: number): boolean {
    return typeof precio === 'number' && precio > 0 && isFinite(precio);
  }

  getValue(): number {
    return this.value;
  }

  equals(other: PrecioUnitario): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return `$${this.value.toFixed(2)}`;
  }

  multiply(cantidad: number): number {
    return this.value * cantidad;
  }

  add(other: PrecioUnitario): PrecioUnitario {
    return new PrecioUnitario(this.value + other.value);
  }
}
