// src/products/domain/repositories/producto.repository.ts
import { Producto } from '../entities/producto.entity';

export interface ProductoRepository {
  save(producto: Producto): Promise<Producto>;
  findAll(): Promise<Producto[]>;
  findById(id: number): Promise<Producto | null>;
  update(id: number, producto: Partial<Producto>): Promise<Producto | null>;
  delete(id: number): Promise<boolean>;
}
