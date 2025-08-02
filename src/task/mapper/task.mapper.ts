import { Injectable } from "@nestjs/common";
import { TaskDocument } from "../schemas/task.schema";
import { TaskModel } from "../models/task.model";
import { ResponseTaskDto } from "../dtos/response-task.dto";
import { plainToClass } from "class-transformer";

// @Injectable()
export class TaskMapper {
  static convertSchemaToModel(taskDocument: TaskDocument): TaskModel {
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

  static convertModelToDto(task: TaskModel): ResponseTaskDto {
    return plainToClass(ResponseTaskDto, {
      id: task.id,
      title: task.title,
      description: task.description,
      completed: task.completed,
      startAt: task.startAt.toISOString(),
      endAt: task.endAt.toISOString(),
    });
  }

  static convertDtoToModel(taskDto: Partial<ResponseTaskDto>, userId: string): TaskModel {
    return new TaskModel({
      title: taskDto.title,
      description: taskDto.description,
      completed: taskDto.completed,
      users: userId,
      startAt: taskDto.startAt ? new Date(taskDto.startAt) : new Date(),
      endAt: taskDto.endAt ? new Date(taskDto.endAt) : new Date(),
      createdAt: new Date(),
    })
  }
}