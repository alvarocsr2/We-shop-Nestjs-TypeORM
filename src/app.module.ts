import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShopModule } from './shop/shop.modules';
import { Shop } from './shop/entities/shop.entity';
import { CategoriaModule } from './categoria/categoria.modules';
import { Categoria } from './categoria/entities/categoria.entity';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'db_weshop',
      entities: [Shop,Categoria],
      synchronize: true,
    }),
 ShopModule,
 CategoriaModule
 ],
  controllers: [],
  providers: [],
})
export class AppModule {}
