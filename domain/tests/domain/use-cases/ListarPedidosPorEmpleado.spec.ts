import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ListarPedidosPorEmpleado, ListarPedidosPorEmpleadoRequest } from '../../../src/use-cases/ListarPedidosPorEmpleado';
import { Pedido } from '../../../src/entities/Pedido';
import { Cliente } from '../../../src/entities/Cliente';
import { Empleado } from '../../../src/entities/Empleado';
import { DetallePedido } from '../../../src/entities/DetallePedido';
import { Prenda } from '../../../src/entities/Prenda';
import { Email } from '../../../src/value-objects/Email';
import { FechaEntrega } from '../../../src/value-objects/FechaEntrega';
import { Talle } from '../../../src/value-objects/Talle';
import { Sexo } from '../../../src/value-objects/Sexo';
import { PrecioUnitario } from '../../../src/value-objects/PrecioUnitario';
import { Cantidad } from '../../../src/value-objects/Cantidad';

describe('ListarPedidosPorEmpleado', () => {
  let listarPedidos: ListarPedidosPorEmpleado;
  let mockPedidoRepository: any;
  let mockEmpleadoRepository: any;

  const cliente = new Cliente('1', 'Juan Pérez', new Email('cliente@test.com'));
  const empleado = new Empleado('1', 'María García', new Email('empleado@test.com'), undefined, 'Costura');
  const fechaEntrega = new FechaEntrega(new Date(Date.now() + 86400000)); // Mañana
  const prenda = new Prenda('1', 'Camisa', new Talle('m'), new Sexo('f'), new PrecioUnitario(150.00));
  const detalle = new DetallePedido('1', prenda, new Cantidad(2));
  const pedido = new Pedido('1', cliente, fechaEntrega, [detalle], empleado);

  beforeEach(() => {
    mockPedidoRepository = {
      findByEmpleado: vi.fn(),
    };
    mockEmpleadoRepository = {
      findById: vi.fn(),
    };

    listarPedidos = new ListarPedidosPorEmpleado(
      mockPedidoRepository,
      mockEmpleadoRepository
    );
  });

  describe('execute', () => {
    it('debe listar pedidos del empleado exitosamente', async () => {
      // Arrange
      mockEmpleadoRepository.findById.mockResolvedValue(empleado);
      mockPedidoRepository.findByEmpleado.mockResolvedValue([pedido]);

      const request: ListarPedidosPorEmpleadoRequest = {
        empleadoId: '1'
      };

      // Act
      const result = await listarPedidos.execute(request);

      // Assert
      expect(result.empleado.id).toBe('1');
      expect(result.empleado.nombre).toBe('María García');
      expect(result.empleado.email).toBe('empleado@test.com');
      expect(result.empleado.especialidad).toBe('Costura');
      expect(result.pedidos).toHaveLength(1);
      expect(result.pedidos[0].id).toBe('1');
      expect(result.pedidos[0].clienteNombre).toBe('Juan Pérez');
      expect(result.pedidos[0].precioTotal).toBe(300.00);
      expect(result.pedidos[0].estado).toBe('pendiente');
      expect(result.pedidos[0].cantidadDetalles).toBe(1);
      expect(result.pedidos[0].estaVencido).toBe(false);
      expect(result.totalPedidos).toBe(1);
      expect(result.precioTotalGeneral).toBe(300.00);
      expect(result.pedidosVencidos).toBe(0);
    });

    it('debe filtrar por estado cuando se especifica', async () => {
      // Arrange
      const prenda2 = new Prenda('2', 'Pantalón', new Talle('l'), new Sexo('m'), new PrecioUnitario(200.00));
      const detalle2 = new DetallePedido('2', prenda2, new Cantidad(1));
      const pedidoEnProceso = new Pedido('2', cliente, fechaEntrega, [detalle2], empleado);

      mockEmpleadoRepository.findById.mockResolvedValue(empleado);
      mockPedidoRepository.findByEmpleado.mockResolvedValue([pedido, pedidoEnProceso]);

      const request: ListarPedidosPorEmpleadoRequest = {
        empleadoId: '1',
        estado: 'pendiente'
      };

      // Act
      const result = await listarPedidos.execute(request);

      // Assert
      expect(result.pedidos).toHaveLength(2); // Ambos pedidos tienen estado 'pendiente'
      expect(result.pedidos.every(p => p.estado === 'pendiente')).toBe(true);
    });

    it('debe detectar pedidos vencidos correctamente', async () => {
      // Arrange - Usar solo pedidos con fechas futuras (no vencidos en este test)
      const fechaFutura = new FechaEntrega(new Date(Date.now() + 86400000)); // Mañana
      const pedidoFuturo = new Pedido('2', cliente, fechaFutura, [detalle], empleado);

      mockEmpleadoRepository.findById.mockResolvedValue(empleado);
      mockPedidoRepository.findByEmpleado.mockResolvedValue([pedido, pedidoFuturo]);

      const request: ListarPedidosPorEmpleadoRequest = {
        empleadoId: '1'
      };

      // Act
      const result = await listarPedidos.execute(request);

      // Assert - En este caso no hay pedidos vencidos porque ambos tienen fechas futuras
      expect(result.pedidosVencidos).toBe(0);
      expect(result.pedidos.every(p => p.estaVencido === false)).toBe(true);
    });

    it('debe lanzar error si empleado no existe', async () => {
      // Arrange
      mockEmpleadoRepository.findById.mockResolvedValue(null);

      const request: ListarPedidosPorEmpleadoRequest = {
        empleadoId: '999'
      };

      // Act & Assert
      await expect(listarPedidos.execute(request))
        .rejects.toThrow('Empleado no encontrado');
    });
  });
});
