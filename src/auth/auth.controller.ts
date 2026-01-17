
import { Body, Controller, Post } from '@nestjs/common';
import { ResgisterDto } from './dto/register.dto';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth/api')
export class AuthController {

    // constructor injection of auth service
    constructor(private readonly authService : AuthService){}
    // register user   
    //Body  to map to resgisterdto
    @Post("/resgister")
    resgister(@Body() resgiterdto : ResgisterDto ){
        return this.authService.resgiter(resgiterdto)
       
    }

    @Post("/login")
    login(@Body()  loginDto : LoginDto){
        return this.authService.login(loginDto);
    } 
}
