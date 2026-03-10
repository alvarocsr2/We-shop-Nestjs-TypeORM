import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ShopService } from "../services/shop.service";
import { Shop } from "../entities/shop.entity";




@Controller("/shop")
export class ShopController {
    constructor(private readonly shopService: ShopService){ }

    @Get()
    @HttpCode(HttpStatus.OK)
    findall(): Promise<Shop[]> {
        return this.shopService.findAll();
    }
    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id', ParseIntPipe) id: number): Promise<Shop>{
        return this.shopService.findById(id);
    }
    @Get('/titulo/:titulo')
    @HttpCode(HttpStatus.OK)
    findByAllTitulo(@Param('titulo')titulo: string): Promise<Shop[]>{
        return this.shopService.findAllByTitulo(titulo);
    }
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() shop: Shop): Promise<Shop> {
        return this.shopService.create(shop);
    }
    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() shop: Shop): Promise<Shop> {
        return this.shopService.update(shop);
    }
    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id',ParseIntPipe) id: number){
        return this.shopService.delete(id)
    }
    @Get('/caro/:caro')
    @HttpCode(HttpStatus.OK)
    buscarJogosCaros(){
        return this.shopService.buscarJogosCaros();
    }
    @Get('/barato/:barato')
    @HttpCode(HttpStatus.OK)
    buscarJogosBaratos(){
        return this.shopService.buscarJogosBaratos();
    }
}