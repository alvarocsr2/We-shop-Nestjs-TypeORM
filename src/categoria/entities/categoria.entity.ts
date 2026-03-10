import { isNotEmpty, IsNotEmpty } from 'class-validator';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Shop } from '../../shop/entities/shop.entity';

@Entity({ name:'tb_categoria' })
export class Categoria {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ length: 25, nullable: false })
  genero: string;

  @Column({ length: 15, nullable: false })
  plataforma: string;

  @Column({ nullable: true })
  imagem: string;

    @OneToMany(() => Shop, (shop) => shop.categoria)
    shop: Shop[]; //Array de retorno
}
