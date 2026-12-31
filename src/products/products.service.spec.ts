import { Test, TestingModule } from '@nestjs/testing';
import { LoggerService } from '../logger/logger.service.js';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService, LoggerService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all seeded products and find by id', () => {
    expect(service.findAll().length).toBe(3);
    expect(service.findById(1).name).toBe('Wireless Mouse');
  });

  it('should create a product and default inStock to true', () => {
    const created = service.create({
      name: 'Mechanical Keyboard',
      price: 129.99,
      category: 'Accessories',
    });
    expect(created.id).toBe(4);
    expect(created.inStock).toBe(true);
    expect(service.findAll().length).toBe(4);
  });
});
