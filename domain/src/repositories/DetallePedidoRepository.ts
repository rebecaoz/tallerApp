import { DetallePedido } from '../entities/DetallePedido';
import { Pedido } from '../entities/Pedido';

/**
 * Interface para el repositorio de DetallePedido
 * Define las operaciones de persistencia sin implementación concreta
 */
export interface DetallePedidoRepository {
  save(detalle: DetallePedido): Promise<void>;
  findById(id: string): Promise<DetallePedido | null>;
  findByPedido(pedidoId: string): Promise<DetallePedido[]>;
  saveAll(detalles: DetallePedido[]): Promise<void>;
  delete(id: string): Promise<void>;
  deleteByPedido(pedidoId: string): Promise<void>;
}
