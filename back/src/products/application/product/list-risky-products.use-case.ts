import { Injectable, Inject } from '@nestjs/common'; // Importe Inject
import { ProductRepository } from '../../domain/product/product.repository';
import { ProductOutput } from './dtos/create-product.dto';
import { PRODUCT_REPOSITORY } from '../../domain/product/product.constants'; // Importe o token

@Injectable()
export class ListRiskyProductsUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY) // Use @Inject com o token
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(): Promise<ProductOutput[]> {
    const products = await this.productRepository.findRiskyProducts();
    return products.map((product) => ({
      id: product.id,
      name: product.name,
      spectrumType: product.spectrumType,
      thcPercentual: product.thcPercentual,
      cbdPercentual: product.cbdPercentual,
      therapeuticCategory: product.therapeuticCategory,
      anvisaStatus: product.anvisaStatus,
      riskExplanation: `Product with high THC (${product.thcPercentual}%) and ${product.therapeuticCategory} category requires special attention.`,
    }));
  }
}
