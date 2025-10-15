/**
 * Value Object para Talle con valores permitidos
 * Garantiza que solo se usen talles válidos del negocio
 */
export type TallePermitido = 's' | 'm' | 'l' | 'xl';

export class Talle {
  private readonly value: TallePermitido;

  constructor(talle: string) {
    if (!this.isValid(talle)) {
      throw new Error('Talle debe ser s, m, l o xl');
    }
    this.value = talle.toLowerCase() as TallePermitido;
  }

  private isValid(talle: string): boolean {
    const tallesPermitidos: TallePermitido[] = ['s', 'm', 'l', 'xl'];
    return tallesPermitidos.includes(talle.toLowerCase() as TallePermitido);
  }

  getValue(): TallePermitido {
    return this.value;
  }

  equals(other: Talle): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value.toUpperCase();
  }

  static getAllowedValues(): TallePermitido[] {
    return ['s', 'm', 'l', 'xl'];
  }
}
