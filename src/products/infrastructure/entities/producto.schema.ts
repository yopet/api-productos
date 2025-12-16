// src/products/infrastructure/entities/producto.schema.ts
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { Producto } from '../../domain/entities/producto.entity';

@Entity({ name: 'productos' })
export class ProductoSchema implements Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  nombre: string;

  @Column()
  descripcion: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precio: number;
}
