import { Test, TestingModule } from '@nestjs/testing';
import { LoggerService } from '../logger/logger.service.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

describe('ProductsController', () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [ProductsService, LoggerService],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should support GET /products, GET /products/:id, and POST /products', () => {
    expect(controller.findAll().length).toBe(3);
    expect(controller.findById(2).name).toBe('27-inch 4K Monitor');
    const created = controller.create({
      name: 'Mechanical Keyboard',
      price: 129.99,
      category: 'Accessories',
    });
    expect(created.id).toBe(4);
  });
});
