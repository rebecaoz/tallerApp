import { Pedido } from '../entities/Pedido';
import { PedidoRepository } from '../repositories/PedidoRepository';
import { ActualizarEstadoPedidoService } from '../services/ActualizarEstadoPedidoService';

export interface ActualizarEstadoPedidoRequest {
  pedidoId: string;
  nuevoEstado: string;
}

export interface ActualizarEstadoPedidoResponse {
  pedidoId: string;
  estadoAnterior: string;
  estadoNuevo: string;
  fechaActualizacion: Date;
  proximosEstadosValidos: string[];
}

/**
 * Caso de uso para actualizar el estado de un pedido
 * Orquesta la actualización usando el servicio de dominio
 */
export class ActualizarEstadoPedido {
  private actualizarEstadoService: ActualizarEstadoPedidoService;

  constructor(private pedidoRepository: PedidoRepository) {
    this.actualizarEstadoService = new ActualizarEstadoPedidoService();
  }

  async execute(request: ActualizarEstadoPedidoRequest): Promise<ActualizarEstadoPedidoResponse> {
    // Validar pedido
    const pedido = await this.pedidoRepository.findById(request.pedidoId);
    if (!pedido) {
      throw new Error('Pedido no encontrado');
    }

    // Obtener estado anterior
    const estadoAnterior = pedido.getEstado().getValue();

    // Actualizar estado usando el servicio
    const nuevoEstado = this.actualizarEstadoService.actualizarEstado(
      pedido, 
      request.nuevoEstado
    );

    // Crear nuevo pedido con estado actualizado
    const pedidoActualizado = new Pedido(
      pedido.getId(),
      pedido.getCliente(),
      pedido.getFechaEntrega(),
      pedido.getDetalles(),
      pedido.getEmpleadoAsignado()
    );

    // Obtener próximos estados válidos del estado nuevo
    const proximosEstados = nuevoEstado.getValue() === 'pendiente' 
      ? ['en_proceso']
      : nuevoEstado.getValue() === 'en_proceso'
      ? ['terminado']
      : nuevoEstado.getValue() === 'terminado'
      ? ['entregado']
      : [];

    // Persistir cambios
    await this.pedidoRepository.save(pedidoActualizado);

    return {
      pedidoId: pedido.getId(),
      estadoAnterior,
      estadoNuevo: nuevoEstado.getValue(),
      fechaActualizacion: new Date(),
      proximosEstadosValidos: proximosEstados
    };
  }
}
