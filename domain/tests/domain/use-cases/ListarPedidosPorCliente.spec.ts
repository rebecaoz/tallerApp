import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ListarPedidosPorCliente, ListarPedidosPorClienteRequest } from '../../../src/use-cases/ListarPedidosPorCliente';
import { Pedido } from '../../../src/entities/Pedido';
import { Cliente } from '../../../src/entities/Cliente';
import { DetallePedido } from '../../../src/entities/DetallePedido';
import { Prenda } from '../../../src/entities/Prenda';
import { Email } from '../../../src/value-objects/Email';
import { FechaEntrega } from '../../../src/value-objects/FechaEntrega';
import { Talle } from '../../../src/value-objects/Talle';
import { Sexo } from '../../../src/value-objects/Sexo';
import { PrecioUnitario } from '../../../src/value-objects/PrecioUnitario';
import { Cantidad } from '../../../src/value-objects/Cantidad';

describe('ListarPedidosPorCliente', () => {
  let listarPedidos: ListarPedidosPorCliente;
  let mockPedidoRepository: any;
  let mockClienteRepository: any;

  const cliente = new Cliente('1', 'Juan Pérez', new Email('cliente@test.com'));
  const fechaEntrega = new FechaEntrega(new Date(Date.now() + 86400000)); // Mañana
  const prenda = new Prenda('1', 'Camisa', new Talle('m'), new Sexo('f'), new PrecioUnitario(150.00));
  const detalle = new DetallePedido('1', prenda, new Cantidad(2));
  const pedido = new Pedido('1', cliente, fechaEntrega, [detalle]);

  beforeEach(() => {
    mockPedidoRepository = {
      findByCliente: vi.fn(),
    };
    mockClienteRepository = {
      findById: vi.fn(),
    };

    listarPedidos = new ListarPedidosPorCliente(
      mockPedidoRepository,
      mockClienteRepository
    );
  });

  describe('execute', () => {
    it('debe listar pedidos del cliente exitosamente', async () => {
      // Arrange
      mockClienteRepository.findById.mockResolvedValue(cliente);
      mockPedidoRepository.findByCliente.mockResolvedValue([pedido]);

      const request: ListarPedidosPorClienteRequest = {
        clienteId: '1'
      };

      // Act
      const result = await listarPedidos.execute(request);

      // Assert
      expect(result.cliente.id).toBe('1');
      expect(result.cliente.nombre).toBe('Juan Pérez');
      expect(result.cliente.email).toBe('cliente@test.com');
      expect(result.pedidos).toHaveLength(1);
      expect(result.pedidos[0].id).toBe('1');
      expect(result.pedidos[0].precioTotal).toBe(300.00);
      expect(result.pedidos[0].estado).toBe('pendiente');
      expect(result.pedidos[0].tieneEmpleadoAsignado).toBe(false);
      expect(result.pedidos[0].cantidadDetalles).toBe(1);
      expect(result.totalPedidos).toBe(1);
      expect(result.precioTotalGeneral).toBe(300.00);
    });

    it('debe retornar lista vacía si cliente no tiene pedidos', async () => {
      // Arrange
      mockClienteRepository.findById.mockResolvedValue(cliente);
      mockPedidoRepository.findByCliente.mockResolvedValue([]);

      const request: ListarPedidosPorClienteRequest = {
        clienteId: '1'
      };

      // Act
      const result = await listarPedidos.execute(request);

      // Assert
      expect(result.pedidos).toHaveLength(0);
      expect(result.totalPedidos).toBe(0);
      expect(result.precioTotalGeneral).toBe(0);
    });

    it('debe lanzar error si cliente no existe', async () => {
      // Arrange
      mockClienteRepository.findById.mockResolvedValue(null);

      const request: ListarPedidosPorClienteRequest = {
        clienteId: '999'
      };

      // Act & Assert
      await expect(listarPedidos.execute(request))
        .rejects.toThrow('Cliente no encontrado');
    });

    it('debe calcular totales correctamente con múltiples pedidos', async () => {
      // Arrange
      const prenda2 = new Prenda('2', 'Pantalón', new Talle('l'), new Sexo('m'), new PrecioUnitario(200.00));
      const detalle2 = new DetallePedido('2', prenda2, new Cantidad(1));
      const pedido2 = new Pedido('2', cliente, fechaEntrega, [detalle2]);

      mockClienteRepository.findById.mockResolvedValue(cliente);
      mockPedidoRepository.findByCliente.mockResolvedValue([pedido, pedido2]);

      const request: ListarPedidosPorClienteRequest = {
        clienteId: '1'
      };

      // Act
      const result = await listarPedidos.execute(request);

      // Assert
      expect(result.totalPedidos).toBe(2);
      expect(result.precioTotalGeneral).toBe(500.00); // 300 + 200
    });
  });
});
