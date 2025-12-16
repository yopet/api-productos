// src/products/infrastructure/adapters/typeorm-producto.repository.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from '../../domain/entities/producto.entity';
import { ProductoRepository } from '../../domain/repositories/producto.repository';
import { ProductoSchema } from '../entities/producto.schema';

@Injectable()
export class TypeOrmProductoRepository implements ProductoRepository {
  constructor(
    @InjectRepository(ProductoSchema)
    private readonly repository: Repository<ProductoSchema>,
  ) {}

  async save(producto: Producto): Promise<Producto> {
    return this.repository.save(producto);
  }

  async findAll(): Promise<Producto[]> {
    return this.repository.find();
  }

  async findById(id: number): Promise<Producto | null> {
    return this.repository.findOneBy({ id });
  }

  async update(id: number, producto: Partial<Producto>): Promise<Producto | null> {
    await this.repository.update(id, producto);
    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
