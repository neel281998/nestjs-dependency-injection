import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from '../logger/logger.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import type { Product } from './interfaces/product.interface.js';

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Wireless Mouse',
      price: 29.99,
      category: 'Accessories',
      inStock: true,
    },
    {
      id: 2,
      name: '27-inch 4K Monitor',
      price: 349.5,
      category: 'Displays',
      inStock: true,
    },
    {
      id: 3,
      name: 'USB-C Hub',
      price: 49.0,
      category: 'Adapters',
      inStock: true,
    },
  ];

  private nextId = 4;

  constructor(private readonly logger: LoggerService) {}

  findAll(): Product[] {
    return this.products;
  }

  findById(id: number): Product {
    const product = this.products.find((item) => item.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  create(product: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      name: product.name,
      price: product.price,
      category: product.category,
      inStock: product.inStock ?? true,
    };
    this.products.push(newProduct);
    this.logger.log(
      'ProductsService',
      `Created product #${newProduct.id}: ${newProduct.name} ($${newProduct.price}, category=${newProduct.category})`,
    );
    return newProduct;
  }
}
