import { Cliente } from './Cliente';
import { Empleado } from './Empleado';
import { DetallePedido } from './DetallePedido';
import { FechaEntrega } from '../value-objects/FechaEntrega';
import { PedidoEstado } from '../value-objects/PedidoEstado';

/**
 * Entidad Pedido del dominio
 * Representa un pedido completo con sus detalles y estado
 */
export class Pedido {
  private readonly id: string;
  private readonly cliente: Cliente;
  private readonly fechaEntrega: FechaEntrega;
  private readonly fechaCreacion: Date;
  private readonly detalles: DetallePedido[];
  private readonly estado: PedidoEstado;
  private readonly empleadoAsignado?: Empleado;

  constructor(
    id: string,
    cliente: Cliente,
    fechaEntrega: FechaEntrega,
    detalles: DetallePedido[],
    empleadoAsignado?: Empleado
  ) {
    this.validateInput(id, detalles);
    
    this.id = id;
    this.cliente = cliente;
    this.fechaEntrega = fechaEntrega;
    this.fechaCreacion = new Date();
    this.detalles = [...detalles]; // Crear copia para inmutabilidad
    this.estado = new PedidoEstado('pendiente');
    this.empleadoAsignado = empleadoAsignado;
  }

  private validateInput(id: string, detalles: DetallePedido[]): void {
    if (!id || id.trim().length === 0) {
      throw new Error('ID del pedido es requerido');
    }
    if (!detalles || detalles.length === 0) {
      throw new Error('El pedido debe tener al menos un detalle');
    }
  }

  getId(): string {
    return this.id;
  }

  getCliente(): Cliente {
    return this.cliente;
  }

  getFechaEntrega(): FechaEntrega {
    return this.fechaEntrega;
  }

  getFechaCreacion(): Date {
    return new Date(this.fechaCreacion.getTime());
  }

  getDetalles(): DetallePedido[] {
    return [...this.detalles]; // Retornar copia
  }

  getEstado(): PedidoEstado {
    return this.estado;
  }

  getEmpleadoAsignado(): Empleado | undefined {
    return this.empleadoAsignado;
  }

  calcularPrecioTotal(): number {
    return this.detalles.reduce((total, detalle) => {
      return total + detalle.calcularSubtotal();
    }, 0);
  }

  tieneEmpleadoAsignado(): boolean {
    return this.empleadoAsignado !== undefined;
  }

  puedeAsignarEmpleado(empleado: Empleado): boolean {
    return this.estado.getValue() === 'pendiente' && empleado.puedeSerAsignado();
  }

  puedeActualizarEstado(): boolean {
    return this.estado.getValue() !== 'entregado';
  }

  equals(other: Pedido): boolean {
    return this.id === other.id;
  }

  toString(): string {
    return `Pedido #${this.id} - ${this.cliente.getNombre()} - ${this.estado.toString()}`;
  }
}
