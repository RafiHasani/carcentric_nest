// users/models/user-response.model.ts

import { Address } from 'src/core/common/types/address.type';
import { Role, UserEntity } from 'src/domain/entities/user.entity';

export class UserModel {
  id: string;
  name: string;
  username: string;
  role: Role;
  avatar?: string;
  address?: Address;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<UserModel>) {
    Object.assign(this, partial);
  }

  static fromEntity(user: UserEntity): UserModel {
    return new UserModel({
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role,
      avatar: user.avatar,
      address: user.address,
      phone: user.phone,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  static fromEntities(users: UserEntity[]): UserModel[] {
    return users.map((user) => this.fromEntity(user));
  }
}
