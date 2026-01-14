import { IsEmail, IsEnum, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    password: string

    @IsNotEmpty()
    @IsEnum(["soldier", "commander"], {message: "use only soldier or commander in your role"})
    role: "soldier" | "commander"
}