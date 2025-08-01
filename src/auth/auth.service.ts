import { Inject, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { SignInDto } from './dto/signin.dto';
import { AuthResponseDto } from './dto/auth-response-dto';
import { SignUpDto } from './dto/signup.dto';
import { IUserRepository } from 'src/user/interfaces/i-user-repository.interface';
import { UserModel } from 'src/user/models/user.model';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    @Inject("IUserRepository")
    private userRepository: IUserRepository
  ) {}

  private signToken(user: UserModel): AuthResponseDto {
    const payload = {
      id: user.id.toString(),
      email: user.email,
    };

    const token = this.jwtService.sign(payload);

    return {
      user: {
        id: user.id.toString(),
        email: user.email,
      },
      token: token,
    };
  }

  async signIn(signInDto: SignInDto): Promise<AuthResponseDto> {
    const user = await this.userRepository.getByEmail(signInDto.email)

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await bcrypt.compare(signInDto.password, user.password);

    if (isValid !== true) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.signToken(user)
  }

  async signUp(signUpDto: SignUpDto): Promise<AuthResponseDto> {
    const user = await this.userRepository.getByEmail(signUpDto.email)
    console.log(user);
    if (user) {
      throw new UnauthorizedException('User existed');
    }

    const encodePassword = await bcrypt.hash(signUpDto.password, 10);

    const newUser = await this.userRepository.create(new UserModel({
      email: signUpDto.email,
      password: encodePassword,
    }))

    if (newUser === null) {
      throw new InternalServerErrorException("Create user failed");
    }

    return this.signToken(newUser);
  }
}
