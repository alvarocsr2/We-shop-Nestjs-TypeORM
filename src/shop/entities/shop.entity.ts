import { IsDecimalOptions } from './../../../node_modules/@types/validator/index.d';
import { isNotEmpty, IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from '../../categoria/entities/categoria.entity';


@Entity({name: "tb_jogos"})
export class Shop {

    @PrimaryGeneratedColumn()
    id: number

    @IsNotEmpty()
    @Column({length: 50, nullable: false})
    titulo: string

    @Column()
    valor: number 
    
    
    @ManyToOne(() => Categoria, (categoria) => categoria.shop,{
        onDelete: "CASCADE"
    })  
    categoria: Categoria
}