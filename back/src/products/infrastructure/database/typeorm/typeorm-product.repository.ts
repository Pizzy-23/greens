import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { Product, AnvisaStatus } from '../../../domain/product/product.entity';
import { ProductRepository } from '../../../domain/product/product.repository';
import { ProductSchema } from './product.schema';

@Injectable()
export class TypeOrmProductRepository implements ProductRepository {
  constructor(
    @InjectRepository(ProductSchema)
    private readonly typeOrmRepository: Repository<Product>,
  ) {}

  async save(product: Product): Promise<Product> {
    return this.typeOrmRepository.save(product);
  }

  async findAll(): Promise<Product[]> {
    return this.typeOrmRepository.find();
  }

  async findRiskyProducts(): Promise<Product[]> {
    return this.typeOrmRepository.find({
      where: [
        { thcPercentual: MoreThan(0.3), therapeuticCategory: 'Neurology' },
        { thcPercentual: MoreThan(0.3), therapeuticCategory: 'Pediatrics' },
      ],
    });
  }
}
