import { Cliente } from '../entities/Cliente';
import { Prenda } from '../entities/Prenda';
import { DetallePedido } from '../entities/DetallePedido';
import { Pedido } from '../entities/Pedido';
import { FechaEntrega } from '../value-objects/FechaEntrega';
import { Cantidad } from '../value-objects/Cantidad';
import { ClienteRepository } from '../repositories/ClienteRepository';
import { PrendaRepository } from '../repositories/PrendaRepository';
import { PedidoRepository } from '../repositories/PedidoRepository';
import { DetallePedidoRepository } from '../repositories/DetallePedidoRepository';

export interface CrearPedidoRequest {
  clienteId: string;
  fechaEntrega: Date;
  detalles: Array<{
    prendaId: string;
    cantidad: number;
  }>;
  empleadoId?: string;
}

export interface CrearPedidoResponse {
  pedidoId: string;
  precioTotal: number;
  fechaCreacion: Date;
}

/**
 * Caso de uso para crear un nuevo pedido
 * Orquesta la creación de pedido y sus detalles
 */
export class CrearPedido {
  constructor(
    private clienteRepository: ClienteRepository,
    private prendaRepository: PrendaRepository,
    private pedidoRepository: PedidoRepository,
    private detallePedidoRepository: DetallePedidoRepository
  ) {}

  async execute(request: CrearPedidoRequest): Promise<CrearPedidoResponse> {
    // Validar cliente
    const cliente = await this.clienteRepository.findById(request.clienteId);
    if (!cliente) {
      throw new Error('Cliente no encontrado');
    }

    // Validar prendas y crear detalles
    const detalles: DetallePedido[] = [];
    for (const detalleRequest of request.detalles) {
      const prenda = await this.prendaRepository.findById(detalleRequest.prendaId);
      if (!prenda) {
        throw new Error(`Prenda con ID ${detalleRequest.prendaId} no encontrada`);
      }

      const cantidad = new Cantidad(detalleRequest.cantidad);
      const detalleId = this.generarId();
      const detalle = new DetallePedido(detalleId, prenda, cantidad);
      detalles.push(detalle);
    }

    // Crear pedido
    const pedidoId = this.generarId();
    const fechaEntrega = new FechaEntrega(request.fechaEntrega);
    const pedido = new Pedido(pedidoId, cliente, fechaEntrega, detalles);

    // Persistir
    await this.pedidoRepository.save(pedido);
    await this.detallePedidoRepository.saveAll(detalles);

    return {
      pedidoId: pedido.getId(),
      precioTotal: pedido.calcularPrecioTotal(),
      fechaCreacion: pedido.getFechaCreacion()
    };
  }

  private generarId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}
