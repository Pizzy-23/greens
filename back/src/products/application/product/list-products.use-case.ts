import { Injectable, Inject } from '@nestjs/common';
import { ProductRepository } from '../../domain/product/product.repository';
import { ProductOutput } from './dtos/create-product.dto';
import { PRODUCT_REPOSITORY } from '../../domain/product/product.constants'; 

@Injectable()
export class ListProductsUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY) 
    private readonly productRepository: ProductRepository
  ) {}

  async execute(): Promise<ProductOutput[]> {
    const products = await this.productRepository.findAll();
    return products.map((product) => ({
      id: product.id,
      name: product.name,
      spectrumType: product.spectrumType,
      thcPercentual: product.thcPercentual,
      cbdPercentual: product.cbdPercentual,
      therapeuticCategory: product.therapeuticCategory,
      anvisaStatus: product.anvisaStatus,
    }));
  }
}