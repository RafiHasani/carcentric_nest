import { CarEntity } from 'src/domain/entities/car.entity';
import { PaginationDto } from './dtos/car.pagination.dto';
import { SearchService } from './../search/search.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Equal,
  FindOptionsWhere,
  ILike,
  MoreThanOrEqual,
  Repository,
} from 'typeorm';
import { CreateCarDto } from './dtos/car.dto';
import { UpdateCarDto } from './dtos/car.update.dto';
import { FilterCarDto } from './dtos/car.filter.dto';
import { QueryDslQueryContainer } from '@elastic/elasticsearch/lib/api/types';
import { CarModel } from '@domain/models/car.model';
import { Constants } from 'src/core/common/constants';
import { PaginatedResponseModel } from 'src/domain/models/pagination.model';
import { StorageBucketService } from '../storage-bucket/storage-bucket.service';
import { UploadFilesDto } from '../storage-bucket/dtos/upload_file_dto';
import UploadFileResponseModel from 'src/domain/models/upload_file_response.model';

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(CarEntity)
    private carRepo: Repository<CarEntity>,
    private searchService: SearchService,
    private storageBucketService: StorageBucketService,
  ) {}

  async create(ownerId: string, dto: CreateCarDto) {
    const car = this.carRepo.create({
      ...dto,
      owner: { id: ownerId },
    });

    const saved = await this.carRepo.save(car);

    return CarModel.fromEntity(saved);
  }

  async myCars(myId: string) {
    const myCars = this.carRepo.find({
      where: {
        owner: {
          id: myId,
        },
      },
    });

    return myCars;
  }

  async findAll() {
    const cars = await this.carRepo.find({
      relations: ['owner'],
    });

    return CarModel.fromEntities(cars);
  }

  async findOne(id: string) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!car) throw new Error('Car not found');

    return CarModel.fromEntity(car);
  }

  async findBySlug(slug: string) {
    const car = await this.carRepo.findOne({ where: { slug } });

    if (!car) {
      throw new NotFoundException(`Car with slug "${slug}" not found`);
    }

    return CarModel.fromEntity(car);
  }

  async update(id: string, userId: string, dto: UpdateCarDto) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!car) throw new Error('Car not found');

    // 🔐 Only owner can update
    if (car.owner.id !== userId) {
      throw new Error('Forbidden');
    }

    this.carRepo.merge(car, dto);

    const updated = await this.carRepo.save(car);

    return CarModel.fromEntity(updated);
  }

  async remove(id: string, userId: string) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!car) throw new Error('Car not found');

    if (car.owner.id !== userId) {
      throw new Error('Forbidden');
    }

    await this.carRepo.remove(car);

    return { message: 'Car deleted successfully' };
  }

  async searchCheapCars(maxPrice: number) {
    const query: QueryDslQueryContainer = {
      range: {
        price: { lte: maxPrice },
      },
    };

    return this.searchService.search<CarEntity>('cars', query);
  }

  async getCarsRecentlyAdded(filter: FilterCarDto) {
    const { brand, page, limit } = filter;
    const threeWeeksAgo = new Date();
    threeWeeksAgo.setDate(threeWeeksAgo.getDate() - 100);

    const where: FindOptionsWhere<CarEntity> = {};

    if (brand != undefined) {
      if (brand == 'all') {
        where.createdAt = MoreThanOrEqual(threeWeeksAgo);
        const [cars, totalCount] = await this.carRepo.findAndCount({
          skip: (page - 1) * limit,
          take: limit ?? Constants.PAGE_LIMIT,
          where: where,
          order: { createdAt: 'DESC' },
          relations: ['owner'],
        });

        return new PaginatedResponseModel<CarModel>(
          cars,
          totalCount,
          page,
          limit,
        );
      } else {
        where.brand = ILike(brand);
        where.createdAt = MoreThanOrEqual(threeWeeksAgo);
        const [cars, totalCount] = await this.carRepo.findAndCount({
          skip: (page - 1) * limit,
          take: limit ?? Constants.PAGE_LIMIT,
          where: where,
          order: { createdAt: 'DESC' },
          relations: ['owner'],
        });

        return new PaginatedResponseModel<CarModel>(
          cars,
          totalCount,
          page,
          limit,
        );
      }
    }
  }

  async getCarsPaginated(paginate: PaginationDto) {
    const { page, limit } = paginate;
    const [cars, totalCount] = await this.carRepo.findAndCount({
      skip: (page - 1) * limit,
      take: limit ?? Constants.PAGE_LIMIT,
      relations: ['owner'],
    });

    const carList = CarModel.fromEntities(cars);

    return new PaginatedResponseModel<CarModel>(
      carList,
      totalCount,
      page,
      limit,
    );
  }

  async findFilteredCars(filterDto: FilterCarDto) {
    const { brand, model, maxPrice, isAvailable, title, page, limit, sort } =
      filterDto;

    const must: any[] = [];
    const filter: any[] = [];

    if (brand) must.push({ match: { brand } });
    if (model) must.push({ match: { model } });
    if (title) must.push({ match: { title } });

    if (isAvailable !== undefined) {
      filter.push({ term: { isAvailable } });
    }

    if (maxPrice) {
      filter.push({ range: { price: { lte: maxPrice } } });
    }

    const query = {
      bool: {
        must: must.length > 0 ? must : { match_all: {} },
        filter: filter,
      },
    };

    const [cars, total] = await this.searchService.search<CarEntity>(
      'cars',
      query,
      page,
      limit,
      sort,
    );

    return new PaginatedResponseModel(cars, total, page, limit);
  }

  async uploadCarImages(
    dto: UploadFilesDto,
  ): Promise<UploadFileResponseModel[] | undefined> {
    const uploadPromises = dto.files.map(async (file) => {
      try {
        const uploadResponse = await this.storageBucketService.uploadFile(
          Constants.usersProfileBucket,
          file.fileName,
          file.file.buffer,
        );

        let upload = new UploadFileResponseModel({
          fileName: file.fileName,
          fileKey: file.fileName,
          uploadUrl: file.fileName,
          data: uploadResponse,
          status: 'success',
        });

        return upload;
      } catch (error) {
        return new UploadFileResponseModel({
          fileName: file.fileName,
          status: 'fail',
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    });

    const results = await Promise.all(uploadPromises);

    return results;
  }
}
