import { Injectable, Inject } from '@nestjs/common';
import { CreateTaskDto } from './dtos/create-task.dto';
import { UpdateTaskDto } from './dtos/update-task.dto';
import { plainToClass } from 'class-transformer';
import { ResponseTaskDto } from './dtos/response-task.dto';
// import { UserService } from 'src/user/user.service';
import { ITaskRepository } from './interfaces/i-task-repository.interface';
import { TaskModel } from './models/task.model';
import { TaskMapper } from './mapper/task.mapper';

@Injectable()
export class TaskService {
  constructor(
    @Inject('ITaskRepository') private taskRepository: ITaskRepository,
    // private userService: UserService
  ) {}

  async findAllByUser(
    userId: string,
    completed?: boolean,
  ): Promise<ResponseTaskDto[]> {
    const tasks = await this.taskRepository.getAllByUserId(userId, completed);
    
    return tasks.map((task) => TaskMapper.convertModelToDto(task));
    // return tasks.map((task) => this.convertToResponseDto(task));
  }

  async create(
    userId: string,
    newTask: CreateTaskDto,
  ): Promise<ResponseTaskDto | null> {
    const taskModel = TaskMapper.convertDtoToModel(newTask, userId);
    // const taskModel = new TaskModel({
    //   title: newTask.title,
    //   description: newTask.description,
    //   completed: newTask.completed,
    //   users: userId,
    //   startAt: newTask.startAt ? new Date(newTask.startAt) : new Date(),
    //   endAt: newTask.endAt ? new Date(newTask.endAt) : new Date(),
    //   createdAt: new Date(),
    // });

    const createdTask = await this.taskRepository.create(taskModel);
    
    if (createdTask) {
      // await this.userService.addTaskToUser(userId, createdTask.id);
      return TaskMapper.convertModelToDto(createdTask)
      // return this.convertToResponseDto(createdTask);
    }
    
    return null;
  }

  async update(
    taskId: string,
    userId: string,
    updateTask: UpdateTaskDto,
  ): Promise<ResponseTaskDto | null> {
    const existingTask = await this.taskRepository.getByIdAndUserId(taskId, userId);
    
    if (!existingTask) {
      return null;
    }

    const updatedTaskModel = new TaskModel({
      id: taskId,
      title: updateTask.title ?? existingTask.title,
      description: updateTask.description ?? existingTask.description,
      completed: updateTask.completed ?? existingTask.completed,
      users: userId,
      startAt: updateTask.startAt ? new Date(updateTask.startAt) : existingTask.startAt,
      endAt: updateTask.endAt ? new Date(updateTask.endAt) : existingTask.endAt,
      createdAt: existingTask.createdAt,
    });

    const updatedTask = await this.taskRepository.update(updatedTaskModel);
    
    if (updatedTask) {
      return TaskMapper.convertModelToDto(updatedTask)
      // return this.convertToResponseDto(updatedTask);
    }
    
    return null;
  }

  async remove(taskId: string, userId: string): Promise<ResponseTaskDto | null> {
    const deletedTask = await this.taskRepository.deleteByIdAndUserId(taskId, userId);
    
    if (deletedTask) {
      return TaskMapper.convertModelToDto(deletedTask)
      // return this.convertToResponseDto(deletedTask);
    }
    
    return null;
  }

  private convertToResponseDto(task: TaskModel): ResponseTaskDto {
    return plainToClass(ResponseTaskDto, {
      id: task.id,
      title: task.title,
      description: task.description,
      completed: task.completed,
      startAt: task.startAt.toISOString(),
      endAt: task.endAt.toISOString(),
    });
  }
}
