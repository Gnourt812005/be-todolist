import { Body, Controller, Post } from '@nestjs/common';
import { SignInDto } from './dto/signin.dto';
import { AuthService } from './auth.service';
import { SignUpDto } from './dto/signup.dto';
import { SkipAuth } from './decorators/skip-auth.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signin')
  @SkipAuth()
  async signin(@Body() payload: SignInDto) {
    return await this.authService.signIn(payload);
  }

  @Post('/signup')
  @SkipAuth()
  async signup(@Body() payload: SignUpDto) {
    return await this.authService.signUp(payload);
  }
}
