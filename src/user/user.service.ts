import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';
import { User } from './user.entity';
import { ResgisterDto } from 'src/auth/dto/register.dto';

@Injectable()
export class UserService {
  // is email exists method

//   respository injection database connection
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}
  
  async isEmailExits(email: string): Promise<boolean> {
    const user = await this.userRepo.findOne({ where: { email } });
    return !!user;
  }

  async createUser(user: ResgisterDto): Promise<User>{
    return this.userRepo.save(user);
  }

  async getUserByEmail(email: string): Promise<User | null>{
    return this.userRepo.findOne( { where : { email } } )
  }
}
