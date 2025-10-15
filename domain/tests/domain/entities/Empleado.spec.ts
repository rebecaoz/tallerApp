import { describe, it, expect } from 'vitest';
import { Empleado } from '../../../src/entities/Empleado';
import { Email } from '../../../src/value-objects/Email';

describe('Empleado', () => {
  const email = new Email('empleado@taller.com');
  
  describe('Constructor', () => {
    it('debe crear un empleado activo por defecto', () => {
      const empleado = new Empleado('1', 'María García', email, '987654321', 'Costura');
      
      expect(empleado.getId()).toBe('1');
      expect(empleado.getNombre()).toBe('María García');
      expect(empleado.getEmail()).toBe(email);
      expect(empleado.getTelefono()).toBe('987654321');
      expect(empleado.getEspecialidad()).toBe('Costura');
      expect(empleado.isActivo()).toBe(true);
    });

    it('debe crear un empleado inactivo', () => {
      const empleado = new Empleado('1', 'María García', email, undefined, undefined, false);
      
      expect(empleado.isActivo()).toBe(false);
      expect(empleado.puedeSerAsignado()).toBe(false);
    });

    it('debe lanzar error si el ID está vacío', () => {
      expect(() => {
        new Empleado('', 'María García', email);
      }).toThrow('ID del empleado es requerido');
    });
  });

  describe('puedeSerAsignado', () => {
    it('debe retornar true para empleado activo', () => {
      const empleado = new Empleado('1', 'María García', email, undefined, undefined, true);
      
      expect(empleado.puedeSerAsignado()).toBe(true);
    });

    it('debe retornar false para empleado inactivo', () => {
      const empleado = new Empleado('1', 'María García', email, undefined, undefined, false);
      
      expect(empleado.puedeSerAsignado()).toBe(false);
    });
  });

  describe('toString', () => {
    it('debe mostrar estado activo', () => {
      const empleado = new Empleado('1', 'María García', email);
      
      expect(empleado.toString()).toBe('María García - Activo');
    });

    it('debe mostrar estado inactivo', () => {
      const empleado = new Empleado('1', 'María García', email, undefined, undefined, false);
      
      expect(empleado.toString()).toBe('María García - Inactivo');
    });
  });
});
