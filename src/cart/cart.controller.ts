import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { CartService } from './cart.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('cart')
@ApiBearerAuth()
@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Get user cart' })
  getUserCart(@Request() req) {
    return this.cartService.getUserCart(req.user.userId);
  }

  @Post()
  @ApiOperation({ summary: 'Add item to cart' })
  addToCart(@Request() req, @Body() createCartItemDto: CreateCartItemDto) {
    return this.cartService.addToCart(req.user.userId, createCartItemDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update cart item quantity' })
  updateCartItem(
    @Request() req,
    @Param('id') id: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    return this.cartService.updateCartItem(req.user.userId, id, updateCartItemDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove item from cart' })
  removeCartItem(@Request() req, @Param('id') id: string) {
    return this.cartService.removeCartItem(req.user.userId, id);
  }
}