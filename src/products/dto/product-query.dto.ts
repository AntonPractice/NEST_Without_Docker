import { IsString, IsNumber, IsBoolean, IsOptional, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class ProductQueryDto {
  @ApiPropertyOptional({ enum: ['split', 'window', 'mobile', 'cassette'] })
  @IsOptional()
  @IsEnum(['split', 'window', 'mobile', 'cassette'])
  category?: string;

  @ApiPropertyOptional({ enum: ['daikin', 'mitsubishi', 'lg', 'samsung'] })
  @IsOptional()
  @IsEnum(['daikin', 'mitsubishi', 'lg', 'samsung'])
  brand?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  minPrice?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  maxPrice?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  @Type(() => Boolean)
  inStock?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  limit?: number = 10;
}