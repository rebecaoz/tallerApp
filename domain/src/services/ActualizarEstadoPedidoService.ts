import { Pedido } from '../entities/Pedido';
import { PedidoEstado } from '../value-objects/PedidoEstado';

/**
 * Servicio de dominio para actualizar el estado de pedidos
 * Contiene lógica de negocio para transiciones de estado
 */
export class ActualizarEstadoPedidoService {
  /**
   * Actualiza el estado de un pedido siguiendo las reglas de negocio
   */
  actualizarEstado(pedido: Pedido, nuevoEstado: string): PedidoEstado {
    if (!pedido.puedeActualizarEstado()) {
      throw new Error('El pedido no puede ser actualizado en su estado actual');
    }

    const estadoActual = pedido.getEstado();
    const estadoNuevo = new PedidoEstado(nuevoEstado);

    if (!estadoActual.canTransitionTo(estadoNuevo.getValue())) {
      throw new Error(
        `No se puede cambiar de ${estadoActual.toString()} a ${estadoNuevo.toString()}`
      );
    }

    return estadoNuevo;
  }

  /**
   * Verifica si un pedido puede cambiar a un estado específico
   */
  puedeCambiarEstado(pedido: Pedido, nuevoEstado: string): boolean {
    try {
      this.actualizarEstado(pedido, nuevoEstado);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Obtiene los próximos estados válidos para un pedido
   */
  getProximosEstadosValidos(pedido: Pedido): string[] {
    const estadoActual = pedido.getEstado();
    const todosLosEstados = PedidoEstado.getAllowedValues();
    
    return todosLosEstados.filter(estado => 
      estadoActual.canTransitionTo(estado)
    );
  }

  /**
   * Verifica si un pedido está vencido
   */
  isPedidoVencido(pedido: Pedido): boolean {
    return pedido.getFechaEntrega().isOverdue() && 
           pedido.getEstado().getValue() !== 'entregado';
  }
}
