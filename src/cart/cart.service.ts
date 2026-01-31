import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './cart-item.entity';
import { Product } from 'src/products/products.entity';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';


@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private cartRepository: Repository<CartItem>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async getUserCart(userId: string): Promise<CartItem[]> {
    return this.cartRepository.find({
      where: { userId },
      relations: ['product'],
      order: { createdAt: 'DESC' },
    });
  }

  async addToCart(userId: string, createCartItemDto: CreateCartItemDto): Promise<CartItem> {
    const { productId, quantity = 1 } = createCartItemDto;
    
    // Проверяем существование товара
    const product = await this.productsRepository.findOne({ where: { id: productId } });
    if (!product) {
      throw new NotFoundException(`Product with ID ${productId} not found`);
    }

    // Проверяем наличие товара
    if (!product.inStock) {
      throw new Error('Product is out of stock');
    }

    // Проверяем, есть ли уже товар в корзине
    const existingCartItem = await this.cartRepository.findOne({
      where: { userId, productId },
    });

    if (existingCartItem) {
      // Обновляем количество
      existingCartItem.quantity += quantity;
      return this.cartRepository.save(existingCartItem);
    }

    // Создаем новую запись
    const cartItem = this.cartRepository.create({
      userId,
      productId,
      quantity,
    });

    return this.cartRepository.save(cartItem);
  }

  async updateCartItem(userId: string, id: string, updateCartItemDto: UpdateCartItemDto): Promise<CartItem> {
    const cartItem = await this.cartRepository.findOne({ where: { id } });
    
    if (!cartItem) {
      throw new NotFoundException(`Cart item with ID ${id} not found`);
    }

    // Проверяем, что пользователь обновляет свою корзину
    if (cartItem.userId !== userId) {
      throw new ForbiddenException('You can only update your own cart items');
    }

    Object.assign(cartItem, updateCartItemDto);
    return this.cartRepository.save(cartItem);
  }

  async removeCartItem(userId: string, id: string): Promise<void> {
    const cartItem = await this.cartRepository.findOne({ where: { id } });
    
    if (!cartItem) {
      throw new NotFoundException(`Cart item with ID ${id} not found`);
    }

    // Проверяем, что пользователь удаляет свою корзину
    if (cartItem.userId !== userId) {
      throw new ForbiddenException('You can only delete your own cart items');
    }

    await this.cartRepository.remove(cartItem);
  }

  async clearUserCart(userId: string): Promise<void> {
    const cartItems = await this.cartRepository.find({ where: { userId } });
    await this.cartRepository.remove(cartItems);
  }
}