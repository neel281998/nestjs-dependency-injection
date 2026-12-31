import { Injectable } from '@nestjs/common';
import { LoggerService } from '../logger/logger.service.js';
import { ProductsService } from '../products/products.service.js';
import { UsersService } from '../users/users.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import type { Order } from './interfaces/order.interface.js';

@Injectable()
export class OrdersService {
  private readonly orders: Order[] = [];
  private nextId = 1;

  constructor(
    private readonly usersService: UsersService,
    private readonly productsService: ProductsService,
    private readonly logger: LoggerService,
  ) {}

  findAll(): Order[] {
    return this.orders;
  }

  create(createOrderDto: CreateOrderDto): Order {
    const user = this.usersService.findById(createOrderDto.userId);
    const product = this.productsService.findById(createOrderDto.productId);
    const totalPrice = Number(
      (product.price * createOrderDto.quantity).toFixed(2),
    );

    const newOrder: Order = {
      id: this.nextId++,
      user,
      product,
      quantity: createOrderDto.quantity,
      totalPrice,
      createdAt: new Date().toISOString(),
    };

    this.orders.push(newOrder);
    this.logger.log(
      'OrdersService',
      `Created order #${newOrder.id}: ${user.name} ordered ${newOrder.quantity}x ${product.name} (total=$${totalPrice})`,
    );
    return newOrder;
  }
}
