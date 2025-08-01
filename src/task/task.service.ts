import { Injectable } from '@nestjs/common';
import { Task, TaskDocument } from './schemas/task.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CreateTaskDto } from './dtos/create-task.dto';
import { UpdateTaskDto } from './dtos/update-task.dto';
import { plainToClass } from 'class-transformer';
import { ResponseTaskDto } from './dtos/response-task.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
    private userService: UserService
  ) {}
  async findAllByUser(
    userId: string,
    completed?: boolean,
  ): Promise<ResponseTaskDto[]> {
    let filter: any = { users: userId };
    if (completed !== undefined) {
      filter.completed = completed;
    }

    const tasks = await this.taskModel.find(filter).exec();
    console.log(tasks)
    return (tasks).map((task) =>
      plainToClass(ResponseTaskDto, task.toObject()),
    );
  }

  async create(
    userId: string,
    newTask: CreateTaskDto,
  ): Promise<ResponseTaskDto | null> {
    const task = new this.taskModel({
      ...newTask,
      users: userId,
    });
    const res = await task.save();
    this.userService.addTaskToUser(userId, res._id.toString())
    return plainToClass(ResponseTaskDto, res.toObject());
  }

  async update(
    taskId: string,
    userId: string,
    updateTask: UpdateTaskDto,
  ): Promise<ResponseTaskDto | null> {
    const task = await this.taskModel
      .findByIdAndUpdate({ _id: taskId, users: userId }, updateTask, {
        new: true,
      })
      .exec();
    if (task) return plainToClass(ResponseTaskDto, task.toObject());
    else {
      return null;
    }
  }

  async remove(taskId: string, userId: string): Promise<ResponseTaskDto | null> {
    const task = await this.taskModel
      .findByIdAndDelete({ _id: taskId, users: userId })
      .exec();
    if (task) return plainToClass(ResponseTaskDto, task.toObject());
    else {
      return null;
    }
  }
}
