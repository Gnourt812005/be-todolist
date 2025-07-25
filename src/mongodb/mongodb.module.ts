import { DynamicModule, Module } from '@nestjs/common';
import { MongodbService } from './mongodb.service';
import { MongodbConfig } from './interfaces/mongodb-config.interface';
import { MongooseModule } from '@nestjs/mongoose';

@Module({})
export class MongodbModule {
  static forRoot(config: MongodbConfig): DynamicModule {
    return {
      module: MongodbModule,
      imports: [
        MongooseModule.forRoot(config.url)
      ],
      providers: [
        {
          provide: 'MONGODB_CONFIG',
          useValue: config 
        },
        MongodbService
      ],
      exports: [MongodbService],
      global: true 
    }
  }

}
