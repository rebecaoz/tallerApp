import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AsignarPedidoAEmpleado, AsignarPedidoRequest } from '../../../src/use-cases/AsignarPedidoAEmpleado';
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

describe('AsignarPedidoAEmpleado', () => {
  let asignarPedido: AsignarPedidoAEmpleado;
  let mockPedidoRepository: any;
  let mockEmpleadoRepository: any;

  const cliente = new Cliente('1', 'Juan Pérez', new Email('cliente@test.com'));
  const empleado = new Empleado('1', 'María García', new Email('empleado@test.com'));
  const empleadoInactivo = new Empleado('2', 'Pedro López', new Email('pedro@test.com'), undefined, undefined, false);
  
  const fechaEntrega = new FechaEntrega(new Date(Date.now() + 86400000)); // Mañana
  const prenda = new Prenda('1', 'Camisa', new Talle('m'), new Sexo('f'), new PrecioUnitario(150.00));
  const detalle = new DetallePedido('1', prenda, new Cantidad(2));
  const pedido = new Pedido('1', cliente, fechaEntrega, [detalle]);

  beforeEach(() => {
    mockPedidoRepository = {
      findById: vi.fn(),
      save: vi.fn(),
    };
    mockEmpleadoRepository = {
      findById: vi.fn(),
    };

    asignarPedido = new AsignarPedidoAEmpleado(
      mockPedidoRepository,
      mockEmpleadoRepository
    );
  });

  describe('execute', () => {
    it('debe asignar empleado a pedido exitosamente', async () => {
      // Arrange
      mockPedidoRepository.findById.mockResolvedValue(pedido);
      mockEmpleadoRepository.findById.mockResolvedValue(empleado);
      mockPedidoRepository.save.mockResolvedValue(undefined);

      const request: AsignarPedidoRequest = {
        pedidoId: '1',
        empleadoId: '1'
      };

      // Act
      const result = await asignarPedido.execute(request);

      // Assert
      expect(result.pedidoId).toBe('1');
      expect(result.empleadoId).toBe('1');
      expect(result.empleadoNombre).toBe('María García');
      expect(result.fechaAsignacion).toBeInstanceOf(Date);
      expect(mockPedidoRepository.save).toHaveBeenCalled();
    });

    it('debe lanzar error si pedido no existe', async () => {
      // Arrange
      mockPedidoRepository.findById.mockResolvedValue(null);

      const request: AsignarPedidoRequest = {
        pedidoId: '999',
        empleadoId: '1'
      };

      // Act & Assert
      await expect(asignarPedido.execute(request))
        .rejects.toThrow('Pedido no encontrado');
    });

    it('debe lanzar error si empleado no existe', async () => {
      // Arrange
      mockPedidoRepository.findById.mockResolvedValue(pedido);
      mockEmpleadoRepository.findById.mockResolvedValue(null);

      const request: AsignarPedidoRequest = {
        pedidoId: '1',
        empleadoId: '999'
      };

      // Act & Assert
      await expect(asignarPedido.execute(request))
        .rejects.toThrow('Empleado no encontrado');
    });

    it('debe lanzar error si empleado está inactivo', async () => {
      // Arrange
      mockPedidoRepository.findById.mockResolvedValue(pedido);
      mockEmpleadoRepository.findById.mockResolvedValue(empleadoInactivo);

      const request: AsignarPedidoRequest = {
        pedidoId: '1',
        empleadoId: '2'
      };

      // Act & Assert
      await expect(asignarPedido.execute(request))
        .rejects.toThrow('El empleado no está activo');
    });
  });
});
