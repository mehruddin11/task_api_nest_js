import {
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ResgisterDto } from './dto/register.dto';
import { UserService } from 'src/user/user.service';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { jwtConstants } from './contants';
import { LoginDto } from './dto/login.dto';

// dependency injection + IOC container
@Injectable()
export class AuthService {
  //dependecy injection of user service
  private readonly logger = new Logger(AuthService.name);
  constructor(private readonly userService: UserService) {}
  
  /**
   * Registers a new user
   * @param {ResgisterDto} resgisterdto - User details
   * @returns {Promise<{successs: boolean, message: string, token: string}>}
   * @throws {ConflictException} - If email already exists
   */
  async resgiter(resgiterdto: ResgisterDto) {
    const isEmailExits = await this.userService.isEmailExits(resgiterdto.email);

    if (isEmailExits) {
      throw new ConflictException('Email already exists');
    }
    const saltRounds = 10;

    const hashedPassword = await bcrypt.hash(resgiterdto.password, saltRounds);
    resgiterdto.password = hashedPassword;

    const newUser = await this.userService.createUser(resgiterdto);
    const token = jwt.sign(
      {
        id: newUser?.id,
        email: newUser?.email,
      },
      jwtConstants.secret,
      { expiresIn: '1h' },
    );

    this.logger.log(`New user has been Created: ${newUser.email}`);

    return {
      successs: true,
      message: 'User resgistered successfully',
      token: token,
    };
  }

  /**
   * Logs in a user.
   * @param loginDto - The login credentials.
   * @throws UnauthorizedException - If the email or password is incorrect.
   * @returns An object containing a success flag, a success message, and a JWT token.
   */
  async login(loginDto: LoginDto) {
    const user = await this.userService.getUserByEmail(loginDto.email);

    if (!user) {
      throw new UnauthorizedException('Email or password incorrect');
    }

    const isPasswordMatch = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordMatch) {
      throw new UnauthorizedException('Email or password incorrect');
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      jwtConstants.secret,
      { expiresIn: '1h' },
    );

    this.logger.log(`User logged in: ${user.email}`);

    return {
      success: true,
      message: 'User logged in successfully',
      token,
    };
  }
}
