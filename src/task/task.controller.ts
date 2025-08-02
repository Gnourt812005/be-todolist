import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dtos/create-task.dto';
import { UpdateTaskDto } from './dtos/update-task.dto';
import { ResponseTaskDto } from './dtos/response-task.dto';
import { DeleteTaskDto } from './dtos/delete-task.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('task')
@ApiBearerAuth()
@UseGuards(AuthGuard)
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  async getAll(
    @Query('completed') queryCompleted: boolean,
    @Req() request: Request,
  ): Promise<ResponseTaskDto[]> {
    const userId = request['userId'];

    return await this.taskService.findAllByUser(userId, queryCompleted);
  }

  @Post()
  async post(
    @Body() new_obj: CreateTaskDto,
    @Req() request: Request
  ): Promise<ResponseTaskDto | null> {
    const userId = request['userId'];
    const res = await this.taskService.create(userId, new_obj);
    if (res)
      return res
    throw new HttpException("Task not found", 404) 
  }

  @Put(':id')
  async put(
    @Param('id') taskId: string,   
    @Body() update_obj: UpdateTaskDto, 
    @Req() request: Request
  ): Promise<ResponseTaskDto | null> {
    const userId = request['userId'];
    const res = await this.taskService.update(taskId, userId, update_obj);
    if (res) return res
    throw new HttpException("Task not found", 404) 
  }

  @Delete()
  async remove(
    @Body() taskId: DeleteTaskDto,
    @Req() request: Request
  ) {
    const userId = request['userId'];
    return this.taskService.remove(taskId.id, userId);
  }
}
