import { describe, it, expect } from 'vitest';
import { DetallePedido } from '../../../src/entities/DetallePedido';
import { Prenda } from '../../../src/entities/Prenda';
import { Talle } from '../../../src/value-objects/Talle';
import { Sexo } from '../../../src/value-objects/Sexo';
import { PrecioUnitario } from '../../../src/value-objects/PrecioUnitario';
import { Cantidad } from '../../../src/value-objects/Cantidad';

describe('DetallePedido', () => {
  const talle = new Talle('l');
  const sexo = new Sexo('m');
  const precio = new PrecioUnitario(200.00);
  const prenda = new Prenda('1', 'Pantalón', talle, sexo, precio);
  const cantidad = new Cantidad(2);
  
  describe('Constructor', () => {
    it('debe crear un detalle con datos válidos', () => {
      const detalle = new DetallePedido('1', prenda, cantidad);
      
      expect(detalle.getId()).toBe('1');
      expect(detalle.getPrenda()).toBe(prenda);
      expect(detalle.getCantidad()).toBe(cantidad);
    });

    it('debe lanzar error si el ID está vacío', () => {
      expect(() => {
        new DetallePedido('', prenda, cantidad);
      }).toThrow('ID del detalle es requerido');
    });
  });

  describe('calcularSubtotal', () => {
    it('debe calcular el subtotal correctamente', () => {
      const detalle = new DetallePedido('1', prenda, cantidad);
      
      expect(detalle.calcularSubtotal()).toBe(400.00);
    });

    it('debe calcular el subtotal para cantidad 1', () => {
      const cantidadUno = new Cantidad(1);
      const detalle = new DetallePedido('1', prenda, cantidadUno);
      
      expect(detalle.calcularSubtotal()).toBe(200.00);
    });
  });

  describe('toString', () => {
    it('debe mostrar cantidad y prenda', () => {
      const detalle = new DetallePedido('1', prenda, cantidad);
      
      expect(detalle.toString()).toBe('2 x Pantalón - Talle L - Masculino');
    });
  });
});
