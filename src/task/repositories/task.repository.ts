import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from '../schemas/task.schema';
import { ITaskRepository } from '../interfaces/i-task-repository.interface';
import { TaskModel } from '../models/task.model';
import { TaskMapper } from '../mapper/task.mapper';

@Injectable()
export class TaskRepository implements ITaskRepository {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
  ) {}

  async getAllByUserId(userId: string, completed?: boolean): Promise<TaskModel[]> {
    let query: any = { users: userId };
    
    if (completed !== undefined) {
      query.completed = completed;
    }
    
    const tasks = await this.taskModel.find(query).exec();
    return tasks.map(task => TaskMapper.convertSchemaToModel(task));
    // return tasks.map(task => this.convertToModel(task));
  }

  async get(id: string): Promise<TaskModel | null> {
    const task = await this.taskModel.findById(id).exec();
    return task ? TaskMapper.convertSchemaToModel(task) : null;
    // return task ? this.convertToModel(task) : null;
  }

  async getByIdAndUserId(id: string, userId: string): Promise<TaskModel | null> {
    const task = await this.taskModel.findOne({ _id: id, users: userId }).exec();
    return task ? TaskMapper.convertSchemaToModel(task) : null;
    // return task ? this.convertToModel(task) : null;
  }

  async create(taskModel: TaskModel): Promise<TaskModel | null> {
    const task = new this.taskModel({
      title: taskModel.title,
      description: taskModel.description,
      completed: taskModel.completed,
      users: taskModel.users,
      startAt: taskModel.startAt,
      endAt: taskModel.endAt,
      createdAt: taskModel.createdAt,
    });
    const savedTask = await task.save();
    return TaskMapper.convertSchemaToModel(savedTask);
    // return this.convertToModel(savedTask);
  }

  async update(taskModel: TaskModel): Promise<TaskModel | null> {
    const updatedTask = await this.taskModel
      .findOneAndUpdate(
        { _id: taskModel.id, users: taskModel.users },
        {
          title: taskModel.title,
          description: taskModel.description,
          completed: taskModel.completed,
          startAt: taskModel.startAt,
          endAt: taskModel.endAt,
        },
        { new: true }
      )
      .exec();
    
    return updatedTask ? TaskMapper.convertSchemaToModel(updatedTask) : null;
  }

  async delete(id: string): Promise<TaskModel | null> {
    const deletedTask = await this.taskModel.findByIdAndDelete(id).exec();
    return deletedTask ? TaskMapper.convertSchemaToModel(deletedTask) : null;
  }

  async deleteByIdAndUserId(id: string, userId: string): Promise<TaskModel | null> {
    const deletedTask = await this.taskModel.findOneAndDelete({ _id: id, users: userId }).exec();
    return deletedTask ? TaskMapper.convertSchemaToModel(deletedTask) : null;
    // return deletedTask ? this.convertToModel(deletedTask) : null;
  }

  private convertToModel(taskDocument: TaskDocument): TaskModel {
    return new TaskModel({
      id: taskDocument._id.toString(),
      title: taskDocument.title,
      description: taskDocument.description,
      completed: taskDocument.completed,
      users: taskDocument.users.toString(),
      startAt: taskDocument.startAt,
      endAt: taskDocument.endAt,
      createdAt: taskDocument.createdAt,
    });
  }
}
