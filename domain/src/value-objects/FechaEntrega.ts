/**
 * Value Object para FechaEntrega con validaciones de negocio
 * Garantiza que la fecha sea futura y válida
 */
export class FechaEntrega {
  private readonly value: Date;

  constructor(fecha: Date) {
    if (!this.isValid(fecha)) {
      throw new Error('Fecha de entrega debe ser futura');
    }
    this.value = new Date(fecha.getTime()); // Crear copia para inmutabilidad
  }

  private isValid(fecha: Date): boolean {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const fechaLimite = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
    
    return fechaLimite >= today && !isNaN(fecha.getTime());
  }

  getValue(): Date {
    return new Date(this.value.getTime()); // Retornar copia
  }

  equals(other: FechaEntrega): boolean {
    return this.value.getTime() === other.value.getTime();
  }

  toString(): string {
    return this.value.toISOString().split('T')[0];
  }

  isOverdue(): boolean {
    return this.value < new Date();
  }
}
