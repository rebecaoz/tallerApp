import { Pedido } from '../entities/Pedido';
import { Empleado } from '../entities/Empleado';
import { PedidoRepository } from '../repositories/PedidoRepository';
import { EmpleadoRepository } from '../repositories/EmpleadoRepository';
import { AsignarEmpleadoService } from '../services/AsignarEmpleadoService';

export interface AsignarPedidoRequest {
  pedidoId: string;
  empleadoId: string;
}

export interface AsignarPedidoResponse {
  pedidoId: string;
  empleadoId: string;
  empleadoNombre: string;
  fechaAsignacion: Date;
}

/**
 * Caso de uso para asignar un pedido a un empleado
 * Orquesta la asignación usando el servicio de dominio
 */
export class AsignarPedidoAEmpleado {
  private asignarEmpleadoService: AsignarEmpleadoService;

  constructor(
    private pedidoRepository: PedidoRepository,
    private empleadoRepository: EmpleadoRepository
  ) {
    this.asignarEmpleadoService = new AsignarEmpleadoService(empleadoRepository);
  }

  async execute(request: AsignarPedidoRequest): Promise<AsignarPedidoResponse> {
    // Validar pedido
    const pedido = await this.pedidoRepository.findById(request.pedidoId);
    if (!pedido) {
      throw new Error('Pedido no encontrado');
    }

    // Validar empleado
    const empleado = await this.empleadoRepository.findById(request.empleadoId);
    if (!empleado) {
      throw new Error('Empleado no encontrado');
    }

    // Verificar si se puede asignar
    const puedeAsignar = await this.asignarEmpleadoService.puedeAsignarEmpleado(
      pedido, 
      request.empleadoId
    );

    if (!puedeAsignar) {
      throw new Error('No se puede asignar el empleado al pedido');
    }

    // Crear nuevo pedido con empleado asignado
    const pedidoConEmpleado = new Pedido(
      pedido.getId(),
      pedido.getCliente(),
      pedido.getFechaEntrega(),
      pedido.getDetalles(),
      empleado
    );

    // Persistir cambios
    await this.pedidoRepository.save(pedidoConEmpleado);

    return {
      pedidoId: pedido.getId(),
      empleadoId: empleado.getId(),
      empleadoNombre: empleado.getNombre(),
      fechaAsignacion: new Date()
    };
  }
}
