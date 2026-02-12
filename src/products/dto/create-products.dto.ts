import { IsString, IsNumber, IsArray, IsBoolean, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum ProductCategory {
  SPLIT = 'split',
  WINDOW = 'window',
  MOBILE = 'mobile',
  CASSETTE = 'cassette',
}

export enum ProductBrand {
  DAIKIN = 'daikin',
  MITSUBISHI = 'mitsubishi',
  LG = 'lg',
  SAMSUNG = 'samsung',
}

export class CreateProductDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsNumber()
  price: number;

  @ApiProperty({ enum: ProductCategory })
  @IsEnum(ProductCategory)
  category: ProductCategory;

  @ApiProperty({ enum: ProductBrand })
  @IsEnum(ProductBrand)
  brand: ProductBrand;

  @ApiProperty()
  @IsNumber()
  power: number;

  @ApiProperty({ default: true })
  @IsBoolean()
  inStock: boolean;

  @ApiProperty({ required: false, type: [String] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];
}