import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CrearPedido, CrearPedidoRequest } from '../../../src/use-cases/CrearPedido';
import { Cliente } from '../../../src/entities/Cliente';
import { Prenda } from '../../../src/entities/Prenda';
import { Email } from '../../../src/value-objects/Email';
import { Talle } from '../../../src/value-objects/Talle';
import { Sexo } from '../../../src/value-objects/Sexo';
import { PrecioUnitario } from '../../../src/value-objects/PrecioUnitario';

describe('CrearPedido', () => {
  let crearPedido: CrearPedido;
  let mockClienteRepository: any;
  let mockPrendaRepository: any;
  let mockPedidoRepository: any;
  let mockDetallePedidoRepository: any;

  const cliente = new Cliente('1', 'Juan Pérez', new Email('juan@test.com'));
  const prenda = new Prenda('1', 'Camisa', new Talle('m'), new Sexo('f'), new PrecioUnitario(150.00));

  beforeEach(() => {
    mockClienteRepository = {
      findById: vi.fn(),
    };
    mockPrendaRepository = {
      findById: vi.fn(),
    };
    mockPedidoRepository = {
      save: vi.fn(),
    };
    mockDetallePedidoRepository = {
      saveAll: vi.fn(),
    };

    crearPedido = new CrearPedido(
      mockClienteRepository,
      mockPrendaRepository,
      mockPedidoRepository,
      mockDetallePedidoRepository
    );
  });

  describe('execute', () => {
    it('debe crear un pedido exitosamente', async () => {
      // Arrange
      mockClienteRepository.findById.mockResolvedValue(cliente);
      mockPrendaRepository.findById.mockResolvedValue(prenda);
      mockPedidoRepository.save.mockResolvedValue(undefined);
      mockDetallePedidoRepository.saveAll.mockResolvedValue(undefined);

      const request: CrearPedidoRequest = {
        clienteId: '1',
        fechaEntrega: new Date(Date.now() + 86400000), // Mañana
        detalles: [
          { prendaId: '1', cantidad: 2 }
        ]
      };

      // Act
      const result = await crearPedido.execute(request);

      // Assert
      expect(result.pedidoId).toBeDefined();
      expect(result.precioTotal).toBe(300.00); // 2 * 150.00
      expect(result.fechaCreacion).toBeInstanceOf(Date);
      expect(mockClienteRepository.findById).toHaveBeenCalledWith('1');
      expect(mockPrendaRepository.findById).toHaveBeenCalledWith('1');
      expect(mockPedidoRepository.save).toHaveBeenCalled();
      expect(mockDetallePedidoRepository.saveAll).toHaveBeenCalled();
    });

    it('debe lanzar error si cliente no existe', async () => {
      // Arrange
      mockClienteRepository.findById.mockResolvedValue(null);

      const request: CrearPedidoRequest = {
        clienteId: '999',
        fechaEntrega: new Date(Date.now() + 86400000), // Mañana
        detalles: [{ prendaId: '1', cantidad: 2 }]
      };

      // Act & Assert
      await expect(crearPedido.execute(request))
        .rejects.toThrow('Cliente no encontrado');
    });

    it('debe lanzar error si prenda no existe', async () => {
      // Arrange
      mockClienteRepository.findById.mockResolvedValue(cliente);
      mockPrendaRepository.findById.mockResolvedValue(null);

      const request: CrearPedidoRequest = {
        clienteId: '1',
        fechaEntrega: new Date(Date.now() + 86400000), // Mañana
        detalles: [{ prendaId: '999', cantidad: 2 }]
      };

      // Act & Assert
      await expect(crearPedido.execute(request))
        .rejects.toThrow('Prenda con ID 999 no encontrada');
    });

    it('debe crear pedido con múltiples detalles', async () => {
      // Arrange
      const prenda2 = new Prenda('2', 'Pantalón', new Talle('l'), new Sexo('m'), new PrecioUnitario(200.00));
      
      mockClienteRepository.findById.mockResolvedValue(cliente);
      mockPrendaRepository.findById
        .mockResolvedValueOnce(prenda)
        .mockResolvedValueOnce(prenda2);
      mockPedidoRepository.save.mockResolvedValue(undefined);
      mockDetallePedidoRepository.saveAll.mockResolvedValue(undefined);

      const request: CrearPedidoRequest = {
        clienteId: '1',
        fechaEntrega: new Date(Date.now() + 86400000), // Mañana
        detalles: [
          { prendaId: '1', cantidad: 2 },
          { prendaId: '2', cantidad: 1 }
        ]
      };

      // Act
      const result = await crearPedido.execute(request);

      // Assert
      expect(result.precioTotal).toBe(500.00); // (2 * 150.00) + (1 * 200.00)
      expect(mockDetallePedidoRepository.saveAll).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ id: expect.any(String) }),
          expect.objectContaining({ id: expect.any(String) })
        ])
      );
    });
  });
});
