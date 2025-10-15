import { describe, it, expect } from 'vitest';
import { Cliente } from '../../../src/entities/Cliente';
import { Email } from '../../../src/value-objects/Email';

describe('Cliente', () => {
  const email = new Email('test@example.com');
  
  describe('Constructor', () => {
    it('debe crear un cliente con datos válidos', () => {
      const cliente = new Cliente('1', 'Juan Pérez', email, '123456789', 'Calle 123');
      
      expect(cliente.getId()).toBe('1');
      expect(cliente.getNombre()).toBe('Juan Pérez');
      expect(cliente.getEmail()).toBe(email);
      expect(cliente.getTelefono()).toBe('123456789');
      expect(cliente.getDireccion()).toBe('Calle 123');
    });

    it('debe crear un cliente sin datos opcionales', () => {
      const cliente = new Cliente('1', 'Juan Pérez', email);
      
      expect(cliente.getId()).toBe('1');
      expect(cliente.getNombre()).toBe('Juan Pérez');
      expect(cliente.getTelefono()).toBeUndefined();
      expect(cliente.getDireccion()).toBeUndefined();
    });

    it('debe lanzar error si el ID está vacío', () => {
      expect(() => {
        new Cliente('', 'Juan Pérez', email);
      }).toThrow('ID del cliente es requerido');
    });

    it('debe lanzar error si el nombre está vacío', () => {
      expect(() => {
        new Cliente('1', '', email);
      }).toThrow('Nombre del cliente es requerido');
    });
  });

  describe('equals', () => {
    it('debe retornar true para clientes con el mismo ID', () => {
      const cliente1 = new Cliente('1', 'Juan Pérez', email);
      const cliente2 = new Cliente('1', 'María García', email);
      
      expect(cliente1.equals(cliente2)).toBe(true);
    });

    it('debe retornar false para clientes con diferentes IDs', () => {
      const cliente1 = new Cliente('1', 'Juan Pérez', email);
      const cliente2 = new Cliente('2', 'Juan Pérez', email);
      
      expect(cliente1.equals(cliente2)).toBe(false);
    });
  });

  describe('toString', () => {
    it('debe retornar string con nombre y email', () => {
      const cliente = new Cliente('1', 'Juan Pérez', email);
      
      expect(cliente.toString()).toBe('Juan Pérez (test@example.com)');
    });
  });
});
