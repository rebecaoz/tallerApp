import { Pedido } from '../entities/Pedido';
import { Empleado } from '../entities/Empleado';
import { EmpleadoRepository } from '../repositories/EmpleadoRepository';

/**
 * Servicio de dominio para asignar empleados a pedidos
 * Contiene lógica de negocio para asignación de recursos
 */
export class AsignarEmpleadoService {
  constructor(private empleadoRepository: EmpleadoRepository) {}

  /**
   * Asigna un empleado específico a un pedido
   */
  async asignarEmpleado(pedido: Pedido, empleadoId: string): Promise<void> {
    if (!pedido.puedeAsignarEmpleado(await this.obtenerEmpleado(empleadoId))) {
      throw new Error('No se puede asignar empleado al pedido en su estado actual');
    }
  }

  

  /**
   * Verifica si un empleado puede ser asignado a un pedido
   */
  async puedeAsignarEmpleado(pedido: Pedido, empleadoId: string): Promise<boolean> {
    const empleado = await this.obtenerEmpleado(empleadoId);
    return pedido.puedeAsignarEmpleado(empleado);
  }

  /**
   * Obtiene un empleado por ID con validación
   */
  private async obtenerEmpleado(empleadoId: string): Promise<Empleado> {
    const empleado = await this.empleadoRepository.findById(empleadoId);
    if (!empleado) {
      throw new Error('Empleado no encontrado');
    }
    if (!empleado.isActivo()) {
      throw new Error('El empleado no está activo');
    }
    return empleado;
  }
}
