// src/products/application/use-cases/delete-producto.use-case.ts
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ProductoRepository } from '../../domain/repositories/producto.repository';

@Injectable()
export class DeleteProductoUseCase {
  constructor(
    @Inject('ProductoRepository')
    private readonly productoRepository: ProductoRepository,
  ) {}

  async execute(id: number): Promise<boolean> {
    const fueEliminado = await this.productoRepository.delete(id);
    if (!fueEliminado) {
      throw new NotFoundException(`Producto con ID "${id}" no encontrado.`);
    }
    return true;
  }
}