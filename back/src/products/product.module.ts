import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateProductUseCase } from './application/product/create-product.use-case';
import { ListProductsUseCase } from './application/product/list-products.use-case';
import { ListRiskyProductsUseCase } from './application/product/list-risky-products.use-case';
import { ProductController } from './infrastructure/http/product.controller';
import { TypeOrmProductRepository } from './infrastructure/database/typeorm/typeorm-product.repository';
import { ProductSchema } from './infrastructure/database/typeorm/product.schema';
import { PRODUCT_REPOSITORY } from './domain/product/product.constants'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([ProductSchema]),
  ],
  controllers: [ProductController],
  providers: [
    {
      provide: PRODUCT_REPOSITORY, 
      useClass: TypeOrmProductRepository,
    },
    CreateProductUseCase,
    ListProductsUseCase,
    ListRiskyProductsUseCase,
  ],
})
export class ProductModule {}