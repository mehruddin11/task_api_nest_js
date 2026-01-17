import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  
  // registering user entity with typeorm
  imports: [TypeOrmModule.forFeature([User])],

  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
