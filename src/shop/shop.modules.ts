import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Shop } from "./entities/shop.entity";
import { ShopService } from "./services/shop.service";
import { ShopController } from "./controllers/shop.controller";




@Module({
    imports: [TypeOrmModule.forFeature([Shop])],
    providers: [ShopService],
    controllers:[ShopController],
    exports: [ShopService],

})
export class ShopModule{}