import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CartService } from '../cart/cart.service';
import { Product } from 'src/products/products.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    private cartService: CartService,
  ) {}

  async findAll(userId: string, role: string): Promise<Order[]> {
    if (role === 'admin') {
      return this.ordersRepository.find({
        relations: ['items', 'items.product'],
        order: { createdAt: 'DESC' },
      });
    }
    
    return this.ordersRepository.find({
      where: { userId },
      relations: ['items', 'items.product'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string, role: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id },
      relations: ['items', 'items.product'],
    });
    
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    if (role !== 'admin' && order.userId !== userId) {
      throw new ForbiddenException('You can only view your own orders');
    }

    return order;
  }

  async create(userId: string, createOrderDto: CreateOrderDto): Promise<Order> {
    // Получаем корзину пользователя
    const cartItems = await this.cartService.getUserCart(userId);
    
    if (cartItems.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    // Проверяем наличие всех товаров и рассчитываем общую сумму
    let totalAmount = 0;
    const orderItems: Partial<OrderItem>[] = [];

    for (const cartItem of cartItems) {
      const product = await this.productsRepository.findOne({
        where: { id: cartItem.productId },
      });

      if (!product) {
        throw new NotFoundException(`Product ${cartItem.productId} not found`);
      }

      if (!product.inStock) {
        throw new BadRequestException(`Product ${product.name} is out of stock`);
      }

      const itemTotal = product.price * cartItem.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        productId: product.id,
        quantity: cartItem.quantity,
        price: product.price,
      });
    }

    // Создаем заказ
    const order = this.ordersRepository.create({
      userId,
      totalAmount,
      ...createOrderDto,
    });

    const savedOrder = await this.ordersRepository.save(order);

    // Создаем элементы заказа
    for (const item of orderItems) {
      const orderItem = this.orderItemsRepository.create({
        ...item,
        orderId: savedOrder.id,
      });
      await this.orderItemsRepository.save(orderItem);
    }

    // Очищаем корзину пользователя
    await this.cartService.clearUserCart(userId);

    return this.findOne(savedOrder.id, userId, 'user');
  }

  async updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto, role: string): Promise<Order> {
    if (role !== 'admin') {
      throw new ForbiddenException('Only admin can update order status');
    }

    const order = await this.ordersRepository.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    order.status = updateOrderStatusDto.status;
    return this.ordersRepository.save(order);
  }
}