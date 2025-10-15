import { Cliente } from '../entities/Cliente';

/**
 * Interface para el repositorio de Cliente
 * Define las operaciones de persistencia sin implementación concreta
 */
export interface ClienteRepository {
  save(cliente: Cliente): Promise<void>;
  findById(id: string): Promise<Cliente | null>;
  findByEmail(email: string): Promise<Cliente | null>;
  findAll(): Promise<Cliente[]>;
  delete(id: string): Promise<void>;
}
