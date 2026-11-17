import {Body,
     Controller,
    Delete,
Get,
Post,
Put,
Param,
Patch,
ParseIntPipe,
Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PartialUpdateProductDto } from './dto/partial-update-product.dto';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    @Post()
    async create(@Body() dto: CreateProductDto) {
        return await this.productsService.create(dto);
    }

    @Get()
    async findAll() {
        return await this.productsService.findAll();
    }

    @Get('search')
    async search (@Query('keyword') keyword: string) {
        return await this.productsService.search(keyword);
    }
 
    @Get('category/:category')
    async findByCategory(@Param('category') category: string) {
        return await this.productsService.findByCategory(category);
    }

    @Patch (':id/toggle-active')
    async toggleActive(@Param('id', ParseIntPipe) id: number) {
        return await this.productsService.toggleActive(id);
    }

    @Get (':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.productsService.findOne(id);
    }

    @Patch (':id')
    async partialUpdate(@Param('id', ParseIntPipe) id: number, @Body() dto: PartialUpdateProductDto) {
        return await this.productsService.update(id, dto);
    }

    @Put (':id')
    async replace(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
        return await this.productsService.replace(id, dto);
    }

    @Delete (':id')
    async remove(@Param('id', ParseIntPipe) id: number) {
        return await this.productsService.remove(id);
    }

}