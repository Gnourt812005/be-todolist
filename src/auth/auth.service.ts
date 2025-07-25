import { Injectable, UnauthorizedException } from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';

import { SignInDto } from './dto/signin.dto';
import { AuthResponseDto } from './dto/auth-response-dto';
import { SignUpDto } from './dto/signup.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(signInDto: SignInDto): Promise<AuthResponseDto> {
    const user = await this.userService.findUserByEmail(signInDto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await bcrypt.compare(signInDto.password, user.password);

    if (isValid !== true) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user._id.toString(),
      email: user.email,
    };

    const token = this.jwtService.sign(payload);

    return {
      user: {
        id: user._id.toString(),
        email: user.email,
      },
      token: token,
    };
  }

  async signUp(signUpDto: SignUpDto): Promise<AuthResponseDto> {
    const user = await this.userService.findUserByEmail(signUpDto.email);
    console.log(user);
    if (user) {
      throw new UnauthorizedException('User existed');
    }

    const encodePassword = await bcrypt.hash(signUpDto.password, 10);

    const newUser = await this.userService.createUser(
      signUpDto.email,
      encodePassword,
    );

    const payload = {
      sub: newUser._id.toString(),
      email: newUser.email,
    };

    const token = this.jwtService.sign(payload);

    return {
      user: {
        id: newUser._id.toString(),
        email: newUser.email,
      },
      token: token,
    };
  }
}
