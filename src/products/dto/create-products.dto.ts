import { IsString, IsNumber, IsArray, IsBoolean, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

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

  @ApiProperty({ enum: ['split', 'window', 'mobile', 'cassette'] })
  @IsEnum(['split', 'window', 'mobile', 'cassette'])
  category: string;

  @ApiProperty({ enum: ['daikin', 'mitsubishi', 'lg', 'samsung'] })
  @IsEnum(['daikin', 'mitsubishi', 'lg', 'samsung'])
  brand: string;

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