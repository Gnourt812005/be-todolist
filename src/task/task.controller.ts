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
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ResponseTaskDto } from './dto/response-task.dto';
import { DeleteTaskDto } from './dto/delete-task.dto';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('task')
@ApiBearerAuth()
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
    const res = this.taskService.create(userId, new_obj);
    if (res)
      return res
    throw new HttpException("Task now found", 404) 
  }

  @Put(':id')
  async put(
    @Param('id') taskId: string,   
    @Body() update_obj: UpdateTaskDto, 
    @Req() request: Request
  ): Promise<ResponseTaskDto | null> {
    const userId = request['userId'];
    const res = this.taskService.update(taskId, userId, update_obj);
    if (res) return res
    throw new HttpException("Task now found", 404) 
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
