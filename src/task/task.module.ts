import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Task, TaskSchema } from './schemas/task.schema';
import { UserModule } from 'src/user/user.module';
import { TaskRepository } from './repositories/task.repository';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Task.name, schema: TaskSchema }]),
    UserModule
  ],
  controllers: [TaskController],
  providers: [
    TaskService, 
    {
      provide: 'ITaskRepository',
      useClass: TaskRepository,
    }
  ],
})
export class TaskModule {}
