import { Injectable, BadRequestException } from '@nestjs/common';
import { ProductClientService } from '../product-client/product-client.service';

export interface Order {
  id: number;
  productId: number;
  quantity: number;
  totalPrice: number;
  createdAt: Date;
}

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private nextId = 1;

  constructor(private readonly productClientService: ProductClientService) {}

  findAll(): Order[] {
    return this.orders;
  }

  async createOrder(productId: number, quantity: number): Promise<Order> {
    const product = await this.productClientService.getProductById(productId);

    if (product.stock < quantity) {
      throw new BadRequestException(
        `Stok tidak mencukupi. Tersisa: ${product.stock}, diminta: ${quantity}`,
      );
    }

    const newStock = product.stock - quantity;
    await this.productClientService.reduceStock(productId, newStock);

    const order: Order = {
      id: this.nextId++,
      productId,
      quantity,
      totalPrice: product.price * quantity,
      createdAt: new Date(),
    };
    this.orders.push(order);
    return order;
  }
}