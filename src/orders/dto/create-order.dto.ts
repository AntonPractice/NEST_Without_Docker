import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty()
  @IsString()
  shippingAddress: string;

  @ApiProperty()
  @IsString()
  phone: string;

  @ApiProperty({ enum: ['card', 'cash', 'online'], default: 'card' })
  @IsOptional()
  @IsEnum(['card', 'cash', 'online'])
  paymentMethod?: string = 'card';
}