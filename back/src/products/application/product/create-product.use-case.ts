import { Injectable, Inject } from '@nestjs/common'; 
import { Product } from '../../domain/product/product.entity';
import { ProductRepository } from '../../domain/product/product.repository';
import { CreateProductInput, ProductOutput } from './dtos/create-product.dto';
import { PRODUCT_REPOSITORY } from '../../domain/product/product.constants'; 

@Injectable()
export class CreateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(input: CreateProductInput): Promise<ProductOutput> {
    const product = Product.create(
      input.name,
      input.spectrumType,
      input.thcPercentual,
      input.cbdPercentual,
      input.therapeuticCategory,
      input.anvisaStatus,
    );

    await this.productRepository.save(product);

    return {
      id: product.id,
      name: product.name,
      spectrumType: product.spectrumType,
      thcPercentual: product.thcPercentual,
      cbdPercentual: product.cbdPercentual,
      therapeuticCategory: product.therapeuticCategory,
      anvisaStatus: product.anvisaStatus,
    };
  }
}
