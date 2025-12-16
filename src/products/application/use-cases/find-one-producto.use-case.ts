// src/products/application/use-cases/find-one-producto.use-case.ts
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Producto } from '../../domain/entities/producto.entity';
import type { ProductoRepository } from '../../domain/repositories/producto.repository';

@Injectable()
export class FindOneProductoUseCase {
  constructor(
    @Inject('ProductoRepository')
    private readonly productoRepository: ProductoRepository,
  ) {}

  async execute(id: number): Promise<Producto> {
    const producto = await this.productoRepository.findById(id);
    if (!producto) {
      throw new NotFoundException(`Producto con ID "${id}" no encontrado.`);
    }
    return producto;
  }
}