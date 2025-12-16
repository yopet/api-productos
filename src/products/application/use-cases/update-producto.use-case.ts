// src/products/application/use-cases/update-producto.use-case.ts
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Producto } from '../../domain/entities/producto.entity';
import type { ProductoRepository } from '../../domain/repositories/producto.repository';
import { UpdateProductoDto } from '../dtos/update-producto.dto';

@Injectable()
export class UpdateProductoUseCase {
  constructor(
    @Inject('ProductoRepository')
    private readonly productoRepository: ProductoRepository,
  ) {}

  async execute(id: number, updateProductoDto: UpdateProductoDto): Promise<Producto> {
    const productoActualizado = await this.productoRepository.update(id, updateProductoDto);
    if (!productoActualizado) {
      throw new NotFoundException(`Producto con ID "${id}" no encontrado.`);
    }
    return productoActualizado;
  }
}