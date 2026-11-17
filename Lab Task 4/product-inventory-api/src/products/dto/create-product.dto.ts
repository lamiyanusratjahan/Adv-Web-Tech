import {Type} from 'class-transformer';
import {IsBoolean,
    IsInt,
    IsNotEmpty,
     IsNumber,
     IsOptional,
     IsPositive,
      IsString, 
      Min,
    Max} from 'class-validator';

    export class CreateProductDto {
        @IsString()
        @IsNotEmpty()
        name: string;

        @IsString()
        @IsNotEmpty()
        description: string;

        @IsNumber()
        @IsPositive()
        price: number;

        @IsInt()
        @Min(0)
        @IsOptional()
        stock: number;

        @IsString()
        @IsNotEmpty()
        category: string;

        @IsBoolean()
        @IsOptional()
        isActive: boolean;

    }