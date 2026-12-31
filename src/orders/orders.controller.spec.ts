import { Test, TestingModule } from '@nestjs/testing';
import { LoggerService } from '../logger/logger.service.js';
import { ProductsService } from '../products/products.service.js';
import { UsersService } from '../users/users.service.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

describe('OrdersController', () => {
  let controller: OrdersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [OrdersService, UsersService, ProductsService, LoggerService],
    }).compile();

    controller = module.get<OrdersController>(OrdersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create and list orders', () => {
    const order = controller.create({ userId: 1, productId: 3, quantity: 2 });
    expect(order.totalPrice).toBe(98);
    expect(controller.findAll().length).toBe(1);
  });
});
