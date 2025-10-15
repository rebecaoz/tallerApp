/**
 * Value Object para Estado de Pedido con valores permitidos
 * Garantiza transiciones de estado válidas según reglas de negocio
 */
export type EstadoPermitido = 'pendiente' | 'en_proceso' | 'terminado' | 'entregado';

export class PedidoEstado {
  private readonly value: EstadoPermitido;

  constructor(estado: string) {
    if (!this.isValid(estado)) {
      throw new Error('Estado debe ser pendiente, en_proceso, terminado o entregado');
    }
    this.value = estado as EstadoPermitido;
  }

  private isValid(estado: string): boolean {
    const estadosPermitidos: EstadoPermitido[] = ['pendiente', 'en_proceso', 'terminado', 'entregado'];
    return estadosPermitidos.includes(estado as EstadoPermitido);
  }

  getValue(): EstadoPermitido {
    return this.value;
  }

  equals(other: PedidoEstado): boolean {
    return this.value === other.value;
  }

  toString(): string {
    const estadosTraducidos = {
      pendiente: 'Pendiente',
      en_proceso: 'En Proceso',
      terminado: 'Terminado',
      entregado: 'Entregado'
    };
    return estadosTraducidos[this.value];
  }

  static getAllowedValues(): EstadoPermitido[] {
    return ['pendiente', 'en_proceso', 'terminado', 'entregado'];
  }

  canTransitionTo(newEstado: EstadoPermitido): boolean {
    const transicionesValidas: Record<EstadoPermitido, EstadoPermitido[]> = {
      pendiente: ['en_proceso'],
      en_proceso: ['terminado'],
      terminado: ['entregado'],
      entregado: [] // Estado final
    };
    
    return transicionesValidas[this.value].includes(newEstado);
  }
}
