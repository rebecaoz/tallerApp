import { Empleado } from '../entities/Empleado';

/**
 * Interface para el repositorio de Empleado
 * Define las operaciones de persistencia sin implementación concreta
 */
export interface EmpleadoRepository {
  save(empleado: Empleado): Promise<void>;
  findById(id: string): Promise<Empleado | null>;
  findByEmail(email: string): Promise<Empleado | null>;
  findAll(): Promise<Empleado[]>;
  findActivos(): Promise<Empleado[]>;
  delete(id: string): Promise<void>;
}
