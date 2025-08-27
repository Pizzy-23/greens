import { IsEnum, IsNumber, IsString, IsNotEmpty, Min } from 'class-validator';
import { SpectrumType, AnvisaStatus } from '../../../domain/product/product.entity';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductInput {
  @ApiProperty({ description: 'Name of the medicinal product', example: 'CBD Oil 5%' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ enum: SpectrumType, description: 'Spectrum type of the product' })
  @IsNotEmpty()
  @IsEnum(SpectrumType)
  spectrumType: SpectrumType;

  @ApiProperty({ description: 'THC percentage', example: 0.2, minimum: 0 })
  @Min(0)
  @IsNumber()
  thcPercentual: number;

  @ApiProperty({ description: 'CBD percentage', example: 5, minimum: 0 })
  @Min(0)
  @IsNumber()
  cbdPercentual: number;

  @ApiProperty({ description: 'Therapeutic category of the product', example: 'Epilepsy' })
  @IsNotEmpty()
  @IsString()
  therapeuticCategory: string;

  @ApiProperty({ enum: AnvisaStatus, description: 'ANVISA compliance status' })
  @IsNotEmpty()
  @IsEnum(AnvisaStatus)
  anvisaStatus: AnvisaStatus;
}

export class ProductOutput {
  @ApiProperty({ description: 'Unique product ID', example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479' })
  id: string;

  @ApiProperty({ description: 'Product name', example: 'CBD Oil 5%' })
  name: string;

  @ApiProperty({ enum: SpectrumType, description: 'Spectrum type' })
  spectrumType: SpectrumType;

  @ApiProperty({ description: 'THC percentage', example: 0.2 })
  thcPercentual: number;

  @ApiProperty({ description: 'CBD percentage', example: 5 })
  cbdPercentual: number;

  @ApiProperty({ description: 'Therapeutic category', example: 'Epilepsy' })
  therapeuticCategory: string;

  @ApiProperty({ enum: AnvisaStatus, description: 'ANVISA status' })
  anvisaStatus: AnvisaStatus;

  @ApiProperty({ description: 'Risk explanation (present only for risky products)', required: false })
  riskExplanation?: string;
}
