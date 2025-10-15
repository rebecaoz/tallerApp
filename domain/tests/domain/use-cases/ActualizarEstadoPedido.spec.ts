import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ActualizarEstadoPedido, ActualizarEstadoPedidoRequest } from '../../../src/use-cases/ActualizarEstadoPedido';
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

describe('ActualizarEstadoPedido', () => {
  let actualizarEstado: ActualizarEstadoPedido;
  let mockPedidoRepository: any;

  const cliente = new Cliente('1', 'Juan Pérez', new Email('cliente@test.com'));
  const fechaEntrega = new FechaEntrega(new Date(Date.now() + 86400000)); // Mañana
  const prenda = new Prenda('1', 'Camisa', new Talle('m'), new Sexo('f'), new PrecioUnitario(150.00));
  const detalle = new DetallePedido('1', prenda, new Cantidad(2));
  const pedido = new Pedido('1', cliente, fechaEntrega, [detalle]);

  beforeEach(() => {
    mockPedidoRepository = {
      findById: vi.fn(),
      save: vi.fn(),
    };

    actualizarEstado = new ActualizarEstadoPedido(mockPedidoRepository);
  });

  describe('execute', () => {
    it('debe actualizar estado de pendiente a en_proceso', async () => {
      // Arrange
      mockPedidoRepository.findById.mockResolvedValue(pedido);
      mockPedidoRepository.save.mockResolvedValue(undefined);

      const request: ActualizarEstadoPedidoRequest = {
        pedidoId: '1',
        nuevoEstado: 'en_proceso'
      };

      // Act
      const result = await actualizarEstado.execute(request);

      // Assert
      expect(result.pedidoId).toBe('1');
      expect(result.estadoAnterior).toBe('pendiente');
      expect(result.estadoNuevo).toBe('en_proceso');
      expect(result.fechaActualizacion).toBeInstanceOf(Date);
      expect(result.proximosEstadosValidos).toContain('terminado');
      expect(mockPedidoRepository.save).toHaveBeenCalled();
    });

    it('debe lanzar error si pedido no existe', async () => {
      // Arrange
      mockPedidoRepository.findById.mockResolvedValue(null);

      const request: ActualizarEstadoPedidoRequest = {
        pedidoId: '999',
        nuevoEstado: 'en_proceso'
      };

      // Act & Assert
      await expect(actualizarEstado.execute(request))
        .rejects.toThrow('Pedido no encontrado');
    });

    it('debe lanzar error para transición inválida', async () => {
      // Arrange
      mockPedidoRepository.findById.mockResolvedValue(pedido);

      const request: ActualizarEstadoPedidoRequest = {
        pedidoId: '1',
        nuevoEstado: 'terminado' // No se puede ir directo de pendiente a terminado
      };

      // Act & Assert
      await expect(actualizarEstado.execute(request))
        .rejects.toThrow('No se puede cambiar de Pendiente a Terminado');
    });

    it('debe mostrar próximos estados válidos correctamente', async () => {
      // Arrange
      mockPedidoRepository.findById.mockResolvedValue(pedido);
      mockPedidoRepository.save.mockResolvedValue(undefined);

      const request: ActualizarEstadoPedidoRequest = {
        pedidoId: '1',
        nuevoEstado: 'en_proceso'
      };

      // Act
      const result = await actualizarEstado.execute(request);

      // Assert
      expect(result.proximosEstadosValidos).toEqual(['terminado']);
    });
  });
});
