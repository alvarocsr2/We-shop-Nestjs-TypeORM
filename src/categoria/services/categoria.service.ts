
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from '../entities/categoria.entity';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DeleteResult, ILike, Repository } from 'typeorm';


@Injectable()
export class CategoriaService {

  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}
  async findAll(): Promise<Categoria[]> {
    return await this.categoriaRepository.find();
     
      } relations: {
        shop: true
  }
  async findById(id: number): Promise<Categoria> {
        const  shop = await this.categoriaRepository.findOne({
            where: {
                id
            }
        })
        if (!shop)
            throw new HttpException('Jogo nao encontrado', HttpStatus.NOT_FOUND);

        return shop;
    }
  async findByPlataforma(plataforma: string): Promise<Categoria[]> {
    return await this.categoriaRepository.find({
      where: {
        plataforma: ILike(`%${plataforma}`)
      }, relations: {
        shop: true
        
        
        
      },
    });
  }
  async findByGenero(genero: string): Promise<Categoria[]> {
    return await this.categoriaRepository.find({
      where: {
        genero: ILike(`%${genero}%`)
      }, relations: {
        shop: true
    }});
  }
  async create(categoria: Categoria): Promise<Categoria> {
        return await this.categoriaRepository.save(categoria)
  }
  async update(Categoria: Categoria): Promise<Categoria>{
    await this.findById(Categoria.id)
    return await this.categoriaRepository.save(Categoria)

  }
  async delete(id: number): Promise<DeleteResult>{
    await this.findById(id)

    return await this.categoriaRepository.delete(id)
  }
}
