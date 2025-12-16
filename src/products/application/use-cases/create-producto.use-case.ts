// src/products/application/use-cases/create-producto.use-case.ts
import { Inject, Injectable } from '@nestjs/common';
import { Producto } from '../../domain/entities/producto.entity';
import type { ProductoRepository } from '../../domain/repositories/producto.repository';
import { CreateProductoDto } from '../dtos/create-producto.dto';

@Injectable()
export class CreateProductoUseCase {
  constructor(
    @Inject('ProductoRepository')
    private readonly productoRepository: ProductoRepository,
  ) {}

  async execute(createProductoDto: CreateProductoDto): Promise<Producto> {
    const nuevoProducto = new Producto();
    nuevoProducto.nombre = createProductoDto.nombre;
    nuevoProducto.descripcion = createProductoDto.descripcion;
    nuevoProducto.precio = createProductoDto.precio;
    return this.productoRepository.save(nuevoProducto);
  }
}
