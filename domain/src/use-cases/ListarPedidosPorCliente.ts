import { Pedido } from '../entities/Pedido';
import { Cliente } from '../entities/Cliente';
import { PedidoRepository } from '../repositories/PedidoRepository';
import { ClienteRepository } from '../repositories/ClienteRepository';

export interface ListarPedidosPorClienteRequest {
  clienteId: string;
}

export interface ListarPedidosPorClienteResponse {
  cliente: {
    id: string;
    nombre: string;
    email: string;
  };
  pedidos: Array<{
    id: string;
    fechaCreacion: Date;
    fechaEntrega: Date;
    estado: string;
    precioTotal: number;
    tieneEmpleadoAsignado: boolean;
    cantidadDetalles: number;
  }>;
  totalPedidos: number;
  precioTotalGeneral: number;
}

/**
 * Caso de uso para listar todos los pedidos de un cliente
 * Orquesta la consulta y formateo de datos
 */
export class ListarPedidosPorCliente {
  constructor(
    private pedidoRepository: PedidoRepository,
    private clienteRepository: ClienteRepository
  ) {}

  async execute(request: ListarPedidosPorClienteRequest): Promise<ListarPedidosPorClienteResponse> {
    // Validar cliente
    const cliente = await this.clienteRepository.findById(request.clienteId);
    if (!cliente) {
      throw new Error('Cliente no encontrado');
    }

    // Obtener pedidos del cliente
    const pedidos = await this.pedidoRepository.findByCliente(request.clienteId);

    // Formatear respuesta
    const pedidosFormateados = pedidos.map(pedido => ({
      id: pedido.getId(),
      fechaCreacion: pedido.getFechaCreacion(),
      fechaEntrega: pedido.getFechaEntrega().getValue(),
      estado: pedido.getEstado().getValue(),
      precioTotal: pedido.calcularPrecioTotal(),
      tieneEmpleadoAsignado: pedido.tieneEmpleadoAsignado(),
      cantidadDetalles: pedido.getDetalles().length
    }));

    const precioTotalGeneral = pedidos.reduce((total, pedido) => {
      return total + pedido.calcularPrecioTotal();
    }, 0);

    return {
      cliente: {
        id: cliente.getId(),
        nombre: cliente.getNombre(),
        email: cliente.getEmail().getValue()
      },
      pedidos: pedidosFormateados,
      totalPedidos: pedidos.length,
      precioTotalGeneral
    };
  }
}
