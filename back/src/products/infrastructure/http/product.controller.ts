import { Body, Controller, Get, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { CreateProductUseCase } from '../../application/product/create-product.use-case';
import { ListProductsUseCase } from '../../application/product/list-products.use-case';
import { ListRiskyProductsUseCase } from '../../application/product/list-risky-products.use-case';
import { CreateProductInput, ProductOutput } from '../../application/product/dtos/create-product.dto';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Products')
@Controller('products')
export class ProductController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly listProductsUseCase: ListProductsUseCase,
    private readonly listRiskyProductsUseCase: ListRiskyProductsUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateProductInput })
  @ApiResponse({ status: 201, description: 'Product successfully created.', type: ProductOutput })
  @ApiResponse({ status: 400, description: 'Invalid request or business rule violation.' })
  async create(@Body() input: CreateProductInput): Promise<ProductOutput> {
    return this.createProductUseCase.execute(input);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: 200, description: 'List of all products.', type: [ProductOutput] })
  async findAll(): Promise<ProductOutput[]> {
    return this.listProductsUseCase.execute();
  }

  @Get('risky')
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: 200, description: 'List of products with ANVISA risk.', type: [ProductOutput] })
  async findRiskyProducts(): Promise<ProductOutput[]> {
    return this.listRiskyProductsUseCase.execute();
  }
}
