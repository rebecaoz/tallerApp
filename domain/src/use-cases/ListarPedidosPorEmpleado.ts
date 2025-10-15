import { Pedido } from '../entities/Pedido';
import { Empleado } from '../entities/Empleado';
import { PedidoRepository } from '../repositories/PedidoRepository';
import { EmpleadoRepository } from '../repositories/EmpleadoRepository';

export interface ListarPedidosPorEmpleadoRequest {
  empleadoId: string;
  estado?: string;
}

export interface ListarPedidosPorEmpleadoResponse {
  empleado: {
    id: string;
    nombre: string;
    email: string;
    especialidad?: string;
  };
  pedidos: Array<{
    id: string;
    clienteNombre: string;
    fechaCreacion: Date;
    fechaEntrega: Date;
    estado: string;
    precioTotal: number;
    cantidadDetalles: number;
    estaVencido: boolean;
  }>;
  totalPedidos: number;
  precioTotalGeneral: number;
  pedidosVencidos: number;
}

/**
 * Caso de uso para listar todos los pedidos asignados a un empleado
 * Orquesta la consulta y formateo de datos
 */
export class ListarPedidosPorEmpleado {
  constructor(
    private pedidoRepository: PedidoRepository,
    private empleadoRepository: EmpleadoRepository
  ) {}

  async execute(request: ListarPedidosPorEmpleadoRequest): Promise<ListarPedidosPorEmpleadoResponse> {
    // Validar empleado
    const empleado = await this.empleadoRepository.findById(request.empleadoId);
    if (!empleado) {
      throw new Error('Empleado no encontrado');
    }

    // Obtener pedidos del empleado
    let pedidos = await this.pedidoRepository.findByEmpleado(request.empleadoId);

    // Filtrar por estado si se especifica
    if (request.estado) {
      pedidos = pedidos.filter(pedido => pedido.getEstado().getValue() === request.estado);
    }

    // Formatear respuesta
    const pedidosFormateados = pedidos.map(pedido => {
      const estaVencido = pedido.getFechaEntrega().isOverdue() && 
                         pedido.getEstado().getValue() !== 'entregado';

      return {
        id: pedido.getId(),
        clienteNombre: pedido.getCliente().getNombre(),
        fechaCreacion: pedido.getFechaCreacion(),
        fechaEntrega: pedido.getFechaEntrega().getValue(),
        estado: pedido.getEstado().getValue(),
        precioTotal: pedido.calcularPrecioTotal(),
        cantidadDetalles: pedido.getDetalles().length,
        estaVencido
      };
    });

    const precioTotalGeneral = pedidos.reduce((total, pedido) => {
      return total + pedido.calcularPrecioTotal();
    }, 0);

    const pedidosVencidos = pedidosFormateados.filter(p => p.estaVencido).length;

    return {
      empleado: {
        id: empleado.getId(),
        nombre: empleado.getNombre(),
        email: empleado.getEmail().getValue(),
        especialidad: empleado.getEspecialidad()
      },
      pedidos: pedidosFormateados,
      totalPedidos: pedidos.length,
      precioTotalGeneral,
      pedidosVencidos
    };
  }
}
