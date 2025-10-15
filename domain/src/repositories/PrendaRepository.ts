import { Prenda } from '../entities/Prenda';

/**
 * Interface para el repositorio de Prenda
 * Define las operaciones de persistencia sin implementación concreta
 */
export interface PrendaRepository {
  save(prenda: Prenda): Promise<void>;
  findById(id: string): Promise<Prenda | null>;
  findByTalleAndSexo(talle: string, sexo: string): Promise<Prenda[]>;
  findAll(): Promise<Prenda[]>;
  delete(id: string): Promise<void>;
}
