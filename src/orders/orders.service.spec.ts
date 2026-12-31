import { Test, TestingModule } from '@nestjs/testing';
import { LoggerService } from '../logger/logger.service.js';
import { ProductsService } from '../products/products.service.js';
import { UsersService } from '../users/users.service.js';
import { OrdersService } from './orders.service.js';

describe('OrdersService', () => {
  let service: OrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrdersService, UsersService, ProductsService, LoggerService],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an order combining user and product data', () => {
    const order = service.create({ userId: 1, productId: 1, quantity: 2 });
    expect(order.id).toBe(1);
    expect(order.user.name).toBe('Aarav Mehta');
    expect(order.product.name).toBe('Wireless Mouse');
    expect(order.totalPrice).toBe(59.98);
    expect(service.findAll().length).toBe(1);
  });
});
