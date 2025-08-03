import { MiddlewareConsumer, Module, NestModule, ValidationPipe } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './task/task.module';
import { APP_GUARD } from '@nestjs/core';
import { APP_PIPE } from '@nestjs/core';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { APP_FILTER } from '@nestjs/core';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { MongodbModule } from './mongodb/mongodb.module';
import { AuthGuard } from './auth/auth.guard';
import { JwtModule } from '@nestjs/jwt';
import { TimeLoggerInterceptor } from './time-logger/time-logger.interceptor';
import { GlobalExceptionFilterFilter } from './global-exception-filter/global-exception-filter.filter';
import { MyLoggerModule } from './my-logger/my-logger.module';
import { FormatResponseInterceptor } from './format-response/format-response.interceptor';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // MongooseModule.forRoot(process.env.DATABASE_URL as string),
    MongodbModule.forRoot({
      url: process.env.DATABASE_URL as string,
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
    // {
    //   provide: APP_GUARD,
    //   useClass: AuthGuard,
    // },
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
