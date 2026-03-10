import { InjectRepository } from '@nestjs/typeorm';
import { ILike, LessThan, MoreThan, Repository } from 'typeorm';
import { Shop } from '../entities/shop.entity';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm/browser';

@Injectable()
export class ShopService {
  constructor(
    @InjectRepository(Shop)
    private shopRepository: Repository<Shop>,
  ) {}

  async findAll(): Promise<Shop[]> {
    return await this.shopRepository.find({
      relations: {
        categoria: true,
      },
    });
  }

  async findById(id: number): Promise<Shop> {
    const shop = await this.shopRepository.findOne({
      where: {
        id,
      },
      relations: {
        categoria: true,
      },
    });
    if (!shop)
      throw new HttpException('Jogo nao encontrado', HttpStatus.NOT_FOUND);

    return shop;
  }
  async findAllByTitulo(titulo: string): Promise<Shop[]> {
    return await this.shopRepository.find({
      where: {
        titulo: ILike(`%${titulo}%`),
      },
      relations: {
        categoria: true,
      },
    });
  }
  async create(shop: Shop): Promise<Shop> {
    return await this.shopRepository.save(shop);
  }
  async update(shop: Shop): Promise<Shop> {
    await this.findById(shop.id);
    return await this.shopRepository.save(shop);
  }
  async delete(id: number): Promise<DeleteResult> {
    await this.findById(id);

    return await this.shopRepository.delete(id);
  }
  async buscarJogosCaros() {
    return this.shopRepository.find({
      where: {
        valor: MoreThan(500),
      },
      order: {
        valor: 'DESC',
      },
      relations: {
        categoria: true,
      },
    });
  }
  async buscarJogosBaratos() {
    return this.shopRepository.find({
      where: {
        valor: LessThan(500),
      },
      order: {
        valor: 'ASC',
      },
      relations: {
        categoria: true,
      },
    });
  }
}
