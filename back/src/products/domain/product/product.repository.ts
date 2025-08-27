import { Product } from './product.entity';

export interface ProductRepository {
  save(product: Product): Promise<Product>;
  findAll(): Promise<Product[]>;
  findRiskyProducts(): Promise<Product[]>;
}
