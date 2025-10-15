import { Pedido } from '../entities/Pedido';
import { Cliente } from '../entities/Cliente';
import { Empleado } from '../entities/Empleado';

/**
 * Interface para el repositorio de Pedido
 * Define las operaciones de persistencia sin implementación concreta
 */
export interface PedidoRepository {
  save(pedido: Pedido): Promise<void>;
  findById(id: string): Promise<Pedido | null>;
  findByCliente(clienteId: string): Promise<Pedido[]>;
  findByEmpleado(empleadoId: string): Promise<Pedido[]>;
  findAll(): Promise<Pedido[]>;
  findByEstado(estado: string): Promise<Pedido[]>;
  delete(id: string): Promise<void>;
}
