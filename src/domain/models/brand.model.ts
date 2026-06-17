import { BrandEntity } from '../entities/brands.entity';

export class BrandModel {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  isActive: boolean;
  createdAt: Date;

  constructor(partial: Partial<BrandModel>) {
    Object.assign(this, partial);
  }

  static fromEntity(brand: BrandEntity): BrandModel {
    return new BrandModel({
      id: brand.id,
      name: brand.name,
      slug: brand.slug,
      logoUrl: brand.logoUrl,
      isActive: brand.isActive,
      createdAt: brand.createdAt,
    });
  }

  static fromEntities(brands: BrandEntity[]): BrandModel[] {
    return brands.map(this.fromEntity);
  }
}
