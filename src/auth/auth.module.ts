import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from 'src/user/user.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  // importing user module to use user service in auth service since auth- 
  // service depends on user service and nest  encapsulates dependencies 
  // in their respective modules
  imports: [UserModule],
})
export class AuthModule {}
