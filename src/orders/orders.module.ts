import { Module } from '@nestjs/common';
import { LoggerModule } from '../logger/logger.module.js';
import { ProductsModule } from '../products/products.module.js';
import { UsersModule } from '../users/users.module.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  imports: [UsersModule, ProductsModule, LoggerModule],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
