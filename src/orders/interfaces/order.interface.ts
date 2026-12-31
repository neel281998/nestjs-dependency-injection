import type { Product } from '../../products/interfaces/product.interface.js';
import type { User } from '../../users/interfaces/user.interface.js';

export interface Order {
  id: number;
  user: User;
  product: Product;
  quantity: number;
  totalPrice: number;
  createdAt: string;
}
