import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dtos/login.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(loginDto: LoginDto) {
    // En una app real, validarías user.username y user.password contra la BD
    if (loginDto.username !== 'admin' || loginDto.password !== 'password') {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { username: loginDto.username, sub: 1 }; // sub es el ID del usuario
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}