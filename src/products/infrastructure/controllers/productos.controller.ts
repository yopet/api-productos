// src/products/infrastructure/controllers/productos.controller.ts
import { Controller, Get, Post, Body, Param, Delete, Put, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateProductoDto } from '../../application/dtos/create-producto.dto';
import { UpdateProductoDto } from '../../application/dtos/update-producto.dto';
import { CreateProductoUseCase } from '../../application/use-cases/create-producto.use-case';
import { FindAllProductosUseCase } from '../../application/use-cases/find-all-productos.use-case';
import { FindOneProductoUseCase } from '../../application/use-cases/find-one-producto.use-case';
import { UpdateProductoUseCase } from '../../application/use-cases/update-producto.use-case';
import { DeleteProductoUseCase } from '../../application/use-cases/delete-producto.use-case';
import { Producto } from '../../domain/entities/producto.entity';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('productos')
@ApiBearerAuth() // Indica a Swagger que estos endpoints usan autenticación Bearer (JWT)
@UseGuards(AuthGuard('jwt')) // Protege todos los endpoints de este controlador
@Controller('productos')
export class ProductosController {
  constructor(
    private readonly createProductoUseCase: CreateProductoUseCase,
    private readonly findAllProductosUseCase: FindAllProductosUseCase,
    private readonly findOneProductoUseCase: FindOneProductoUseCase,
    private readonly updateProductoUseCase: UpdateProductoUseCase,
    private readonly deleteProductoUseCase: DeleteProductoUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo producto' })
  @ApiResponse({ status: 201, description: 'El producto ha sido creado exitosamente.', type: Producto })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  create(@Body() createProductoDto: CreateProductoDto) {
    return this.createProductoUseCase.execute(createProductoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los productos' })
  @ApiResponse({ status: 200, description: 'Lista de todos los productos.', type: [Producto] })
  findAll() {
    return this.findAllProductosUseCase.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un producto por su ID' })
  @ApiResponse({ status: 200, description: 'Producto encontrado.', type: Producto })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.findOneProductoUseCase.execute(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un producto existente' })
  @ApiResponse({ status: 200, description: 'El producto ha sido actualizado.', type: Producto })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateProductoDto: UpdateProductoDto) {
    return this.updateProductoUseCase.execute(id, updateProductoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un producto' })
  @ApiResponse({ status: 200, description: 'El producto ha sido eliminado.' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteProductoUseCase.execute(id);
  }
}
