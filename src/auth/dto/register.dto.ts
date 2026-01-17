import { IsEmail, isNotEmpty, IsNotEmpty, IsString, IsStrongPassword, MaxLength, Min, MinLength,  } from "class-validator"

//DTO +  validation 
export class ResgisterDto    {

    @IsNotEmpty()
    @IsString()
    name :string;
    
    @IsEmail()
    email :string;


    @IsNotEmpty()
    @IsString()
    @MaxLength(20)
    @IsStrongPassword({minLength : 6 , minUppercase : 1 , minLowercase : 1 , minNumbers : 1 , minSymbols : 0})
    password : string;
}