import { Injectable } from '@nestjs/common';
import { Task, TaskDocument } from './schema/task.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) { }
  async findAllByUser(
    userId: string,
    completed?: boolean
  ): Promise<TaskDocument[]> {
    let filter: any = { users: userId }
    if (completed !== undefined) {
      filter.completed = completed;
    }
    return this.taskModel
      .find(filter).exec()
  }

  async create(userId: string, newTask: CreateTaskDto): Promise<TaskDocument | null> {
    const task = new this.taskModel({
      ...newTask,
      users: userId
    });
    return task.save()
  }

  async update(taskId: string, userId: string, updateTask: UpdateTaskDto): Promise<TaskDocument | null> {
    return this.taskModel
      .findByIdAndUpdate(
        { _id: taskId, users: userId },
        updateTask,
        { new: true }
      )
      .exec()
  }

  async remove(taskId: string, userId: string): Promise<TaskDocument | null> {
    return this.taskModel
      .findByIdAndDelete(
        { _id: taskId, users: userId },
      )
      .exec()
  }
}
