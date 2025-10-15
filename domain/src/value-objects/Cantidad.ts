/**
 * Value Object para Cantidad con validaciones de negocio
 * Garantiza que la cantidad sea positiva y entera
 */
export class Cantidad {
  private readonly value: number;

  constructor(cantidad: number) {
    if (!this.isValid(cantidad)) {
      throw new Error('Cantidad debe ser un número entero positivo');
    }
    this.value = Math.floor(cantidad);
  }

  private isValid(cantidad: number): boolean {
    return Number.isInteger(cantidad) && cantidad > 0;
  }

  getValue(): number {
    return this.value;
  }

  equals(other: Cantidad): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value.toString();
  }

  add(other: Cantidad): Cantidad {
    return new Cantidad(this.value + other.value);
  }

  multiply(factor: number): Cantidad {
    return new Cantidad(this.value * factor);
  }
}
