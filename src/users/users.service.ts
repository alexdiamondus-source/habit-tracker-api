import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  async findByEmail(email: string): Promise<User | null> {
    // Queries normalize email too, so existing users still resolve even if callers skip DTO transforms.
    return this.userModel.findOne({ where: { email: email.toLowerCase() } });
  }

  async findById(id: number): Promise<User | null> {
    return this.userModel.findByPk(id);
  }

  async create(input: { email: string; name: string; passwordHash: string }): Promise<User> {
    return this.userModel.create({
      email: input.email.toLowerCase(),
      name: input.name,
      passwordHash: input.passwordHash,
    });
  }
}
