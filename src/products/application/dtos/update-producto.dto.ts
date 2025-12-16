// src/products/application/dtos/update-producto.dto.ts
import { IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProductoDto {
  @ApiPropertyOptional({
    example: 'Laptop Pro X',
    description: 'Nuevo nombre del producto',
  })
  @IsString()
  @IsOptional()
  nombre?: string;

  @ApiPropertyOptional({
    example: 'Laptop ultra potente con chip M4',
    description: 'Nueva descripción del producto',
  })
  @IsString()
  @IsOptional()
  descripcion?: string;

  @ApiPropertyOptional({ example: 1599.0, description: 'Nuevo precio del producto' })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  precio?: number;
}
