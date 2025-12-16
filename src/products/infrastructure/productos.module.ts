// src/products/infrastructure/productos.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosController } from './controllers/productos.controller';
import { CreateProductoUseCase } from '../application/use-cases/create-producto.use-case';
import { FindAllProductosUseCase } from '../application/use-cases/find-all-productos.use-case';
import { FindOneProductoUseCase } from '../application/use-cases/find-one-producto.use-case';
import { UpdateProductoUseCase } from '../application/use-cases/update-producto.use-case';
import { DeleteProductoUseCase } from '../application/use-cases/delete-producto.use-case';
import { TypeOrmProductoRepository } from './adapters/typeorm-producto.repository';
import { ProductoSchema } from './entities/producto.schema';

@Module({
  imports: [TypeOrmModule.forFeature([ProductoSchema])],
  controllers: [ProductosController],
  providers: [
    // Casos de Uso
    CreateProductoUseCase,
    FindAllProductosUseCase,
    FindOneProductoUseCase,
    UpdateProductoUseCase,
    DeleteProductoUseCase,

    // Repositorio (Puerto -> Adaptador)
    {
      provide: 'ProductoRepository',
      useClass: TypeOrmProductoRepository,
    },
  ],
})
export class ProductosModule {}
