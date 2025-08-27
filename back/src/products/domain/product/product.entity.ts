import { randomUUID } from 'crypto';

export enum SpectrumType {
  FULL_SPECTRUM = 'Full Spectrum',
  BROAD_SPECTRUM = 'Broad Spectrum',
}

export enum AnvisaStatus {
  APPROVED = 'approved',
  IN_ANALYSIS = 'in analysis',
  NOT_APPROVED = 'not approved',
}

export class Product {
  readonly id: string;
  name: string;
  spectrumType: SpectrumType;
  thcPercentual: number;
  cbdPercentual: number;
  therapeuticCategory: string;
  anvisaStatus: AnvisaStatus;

  private constructor(
    id: string,
    name: string,
    spectrumType: SpectrumType,
    thcPercentual: number,
    cbdPercentual: number,
    therapeuticCategory: string,
    anvisaStatus: AnvisaStatus,
  ) {
    this.id = id;
    this.name = name;
    this.spectrumType = spectrumType;
    this.thcPercentual = thcPercentual;
    this.cbdPercentual = cbdPercentual;
    this.therapeuticCategory = therapeuticCategory;
    this.anvisaStatus = anvisaStatus;
  }

  static create(
    name: string,
    spectrumType: SpectrumType,
    thcPercentual: number,
    cbdPercentual: number,
    therapeuticCategory: string,
    anvisaStatus: AnvisaStatus,
  ): Product {
    const id = randomUUID();
    const product = new Product(id, name, spectrumType, thcPercentual, cbdPercentual, therapeuticCategory, anvisaStatus);
    product.validate();
    return product;
  }

  validate(): void {
    if (this.thcPercentual > 0.3 && this.anvisaStatus === AnvisaStatus.APPROVED) {
      throw new Error('Product with THC above 0.3% cannot have "approved" ANVISA status.');
    }
  }
}
