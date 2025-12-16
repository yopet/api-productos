// src/products/application/use-cases/find-all-productos.use-case.ts
import { Inject, Injectable } from '@nestjs/common';
import { Producto } from '../../domain/entities/producto.entity';
import type { ProductoRepository } from '../../domain/repositories/producto.repository';

@Injectable()
export class FindAllProductosUseCase {
  constructor(
    @Inject('ProductoRepository')
    private readonly productoRepository: ProductoRepository,
  ) {}

  async execute(): Promise<Producto[]> {
    return this.productoRepository.findAll();
  }
}