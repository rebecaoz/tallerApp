/**
 * Value Object para Sexo con valores permitidos
 * Garantiza que solo se usen valores válidos del negocio
 */
export type SexoPermitido = 'f' | 'm';

export class Sexo {
  private readonly value: SexoPermitido;

  constructor(sexo: string) {
    if (!this.isValid(sexo)) {
      throw new Error('Sexo debe ser f o m');
    }
    this.value = sexo.toLowerCase() as SexoPermitido;
  }

  private isValid(sexo: string): boolean {
    const sexosPermitidos: SexoPermitido[] = ['f', 'm'];
    return sexosPermitidos.includes(sexo.toLowerCase() as SexoPermitido);
  }

  getValue(): SexoPermitido {
    return this.value;
  }

  equals(other: Sexo): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value === 'f' ? 'Femenino' : 'Masculino';
  }

  static getAllowedValues(): SexoPermitido[] {
    return ['f', 'm'];
  }
}
