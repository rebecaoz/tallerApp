import { describe, it, expect } from 'vitest';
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

describe('Pedido', () => {
  const clienteEmail = new Email('cliente@test.com');
  const cliente = new Cliente('1', 'Juan Pérez', clienteEmail);
  
  const empleadoEmail = new Email('empleado@test.com');
  const empleado = new Empleado('1', 'María García', empleadoEmail);
  
  const fechaEntrega = new FechaEntrega(new Date(Date.now() + 86400000)); // Mañana
  
  const talle = new Talle('m');
  const sexo = new Sexo('f');
  const precio = new PrecioUnitario(150.00);
  const prenda = new Prenda('1', 'Camisa', talle, sexo, precio);
  const cantidad = new Cantidad(2);
  const detalle = new DetallePedido('1', prenda, cantidad);
  
  describe('Constructor', () => {
    it('debe crear un pedido con datos válidos', () => {
      const pedido = new Pedido('1', cliente, fechaEntrega, [detalle]);
      
      expect(pedido.getId()).toBe('1');
      expect(pedido.getCliente()).toBe(cliente);
      expect(pedido.getFechaEntrega()).toBe(fechaEntrega);
      expect(pedido.getDetalles()).toEqual([detalle]);
      expect(pedido.getEstado().getValue()).toBe('pendiente');
      expect(pedido.getEmpleadoAsignado()).toBeUndefined();
    });

    it('debe crear un pedido con empleado asignado', () => {
      const pedido = new Pedido('1', cliente, fechaEntrega, [detalle], empleado);
      
      expect(pedido.getEmpleadoAsignado()).toBe(empleado);
      expect(pedido.tieneEmpleadoAsignado()).toBe(true);
    });

    it('debe lanzar error si el ID está vacío', () => {
      expect(() => {
        new Pedido('', cliente, fechaEntrega, [detalle]);
      }).toThrow('ID del pedido es requerido');
    });

    it('debe lanzar error si no hay detalles', () => {
      expect(() => {
        new Pedido('1', cliente, fechaEntrega, []);
      }).toThrow('El pedido debe tener al menos un detalle');
    });
  });

  describe('calcularPrecioTotal', () => {
    it('debe calcular el precio total correctamente', () => {
      const pedido = new Pedido('1', cliente, fechaEntrega, [detalle]);
      
      expect(pedido.calcularPrecioTotal()).toBe(300.00);
    });

    it('debe calcular el precio total para múltiples detalles', () => {
      const prenda2 = new Prenda('2', 'Pantalón', talle, sexo, new PrecioUnitario(200.00));
      const detalle2 = new DetallePedido('2', prenda2, new Cantidad(1));
      const pedido = new Pedido('1', cliente, fechaEntrega, [detalle, detalle2]);
      
      expect(pedido.calcularPrecioTotal()).toBe(500.00);
    });
  });

  describe('puedeAsignarEmpleado', () => {
    it('debe retornar true para pedido pendiente y empleado activo', () => {
      const pedido = new Pedido('1', cliente, fechaEntrega, [detalle]);
      
      expect(pedido.puedeAsignarEmpleado(empleado)).toBe(true);
    });

    it('debe retornar false para empleado inactivo', () => {
      const pedido = new Pedido('1', cliente, fechaEntrega, [detalle]);
      const empleadoInactivo = new Empleado('2', 'Pedro', empleadoEmail, undefined, undefined, false);
      
      expect(pedido.puedeAsignarEmpleado(empleadoInactivo)).toBe(false);
    });
  });

  describe('toString', () => {
    it('debe mostrar información del pedido', () => {
      const pedido = new Pedido('1', cliente, fechaEntrega, [detalle]);
      
      expect(pedido.toString()).toBe('Pedido #1 - Juan Pérez - Pendiente');
    });
  });
});
