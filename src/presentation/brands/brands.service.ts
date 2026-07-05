import { Role } from './../../core/common/enums/user.roles.enum';
import { Body, Injectable, Request } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BrandEntity } from 'src/domain/entities/brands.entity';
import { Repository } from 'typeorm';
import { SearchService } from '../search/search.service';
import { CreateBrandDto } from './dtos/brand.dto';
import { BrandModel } from 'src/domain/models/brand.model';
import { NotFoundException } from 'src/core/common/exceptions/exceptions';

@Injectable()
export class BrandsService {
  constructor(
    @InjectRepository(BrandEntity)
    private brandRepo: Repository<BrandEntity>,
  ) {}
  async create(dto: CreateBrandDto) {
    const brand = this.brandRepo.create({
      ...dto,
    });

    const saved = await this.brandRepo.save(brand);

    return BrandModel.fromEntity(saved);
  }

  async findAll(): Promise<BrandModel[]> {
    const brands = (await this.brandRepo.find()).sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    return BrandModel.fromEntities(brands);
  }

  async remove(id: string) {
    try {
      const brand = await this.brandRepo.findOne({
        where: { id },
      });

      if (!brand) {
        throw new NotFoundException('brand not found');
      }

      await this.brandRepo.remove(brand);

      return { message: 'brand deleted successfully' };
    } catch (error) {
      throw new NotFoundException('brand not found');
    }
  }
}
