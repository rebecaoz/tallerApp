import { describe, it, expect } from 'vitest';
import { Prenda } from '../../../src/entities/Prenda';
import { Talle } from '../../../src/value-objects/Talle';
import { Sexo } from '../../../src/value-objects/Sexo';
import { PrecioUnitario } from '../../../src/value-objects/PrecioUnitario';

describe('Prenda', () => {
  const talle = new Talle('m');
  const sexo = new Sexo('f');
  const precio = new PrecioUnitario(150.50);
  
  describe('Constructor', () => {
    it('debe crear una prenda con datos válidos', () => {
      const prenda = new Prenda('1', 'Camisa', talle, sexo, precio, 'Camisa de algodón');
      
      expect(prenda.getId()).toBe('1');
      expect(prenda.getNombre()).toBe('Camisa');
      expect(prenda.getTalle()).toBe(talle);
      expect(prenda.getSexo()).toBe(sexo);
      expect(prenda.getPrecioUnitario()).toBe(precio);
      expect(prenda.getDescripcion()).toBe('Camisa de algodón');
    });

    it('debe crear una prenda sin descripción', () => {
      const prenda = new Prenda('1', 'Pantalón', talle, sexo, precio);
      
      expect(prenda.getDescripcion()).toBeUndefined();
    });

    it('debe lanzar error si el ID está vacío', () => {
      expect(() => {
        new Prenda('', 'Camisa', talle, sexo, precio);
      }).toThrow('ID de la prenda es requerido');
    });
  });

  describe('calcularPrecioTotal', () => {
    it('debe calcular el precio total correctamente', () => {
      const prenda = new Prenda('1', 'Camisa', talle, sexo, precio);
      
      expect(prenda.calcularPrecioTotal(2)).toBe(301.00);
      expect(prenda.calcularPrecioTotal(3)).toBe(451.50);
    });
  });

  describe('toString', () => {
    it('debe mostrar información de la prenda', () => {
      const prenda = new Prenda('1', 'Camisa', talle, sexo, precio);
      
      expect(prenda.toString()).toBe('Camisa - Talle M - Femenino');
    });
  });
});
