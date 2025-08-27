import { EntitySchema } from 'typeorm';
import {
  Product,
  SpectrumType,
  AnvisaStatus,
} from '../../../domain/product/product.entity';

export const ProductSchema = new EntitySchema<Product>({
  name: 'Product',
  tableName: 'products',
  target: Product,
  columns: {
    id: {
      type: String,
      primary: true,
      length: 36,
    },
    name: {
      type: String,
      length: 255,
      nullable: false,
    },
    spectrumType: {
      type: 'varchar',
      length: 50,
      nullable: false,
    },
    thcPercentual: {
      type: 'decimal',
      precision: 5,
      scale: 3,
      nullable: false,
    },
    cbdPercentual: {
      type: 'decimal',
      precision: 5,
      scale: 3,
      nullable: false,
    },
    therapeuticCategory: {
      type: String,
      length: 255,
      nullable: false,
    },
    anvisaStatus: {
      type: 'varchar',
      length: 50,
      nullable: false,
    },
  },
});
