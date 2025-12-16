// src/products/application/dtos/create-producto.dto.ts
import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductoDto {
  @ApiProperty({ example: 'Laptop Pro', description: 'Nombre del producto' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({
    example: 'Potente laptop para profesionales',
    description: 'Descripción detallada del producto',
  })
  @IsString()
  descripcion: string;

  @ApiProperty({ example: 1499.99, description: 'Precio del producto' })
  @IsNumber()
  @IsPositive()
  precio: number;
}
