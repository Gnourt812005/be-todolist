import { Module, ValidationPipe } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './task/task.module';
import { APP_PIPE } from '@nestjs/core';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { APP_FILTER } from '@nestjs/core';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TimeLoggerInterceptor } from './time-logger/time-logger.interceptor';
import { GlobalExceptionFilterFilter } from './global-exception-filter/global-exception-filter.filter';
import { MyLoggerModule } from './my-logger/my-logger.module';
import { FormatResponseInterceptor } from './format-response/format-response.interceptor';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get("DATABASE_URL")
      }),
      inject: [ConfigService]
    }),
    TaskModule,
    UserModule,
    AuthModule,
    JwtModule.register({
      secret: (process.env.JWT_SECRET as string) || '123456',
      signOptions: { expiresIn: '1h' },
      global: true,
    }),
    MyLoggerModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_PIPE,
      useFactory: () => new ValidationPipe({
        transform: true,
      })
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: FormatResponseInterceptor
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TimeLoggerInterceptor
    },
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilterFilter
    },
  ],
})
export class AppModule {}
