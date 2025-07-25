import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ResponseTaskDto } from './dto/response-task.dto';
import { DeleteTaskDto } from './dto/delete-task.dto';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  // @Get()
  // async getAll(
  //   @Query('completed') queryCompleted: string,
  // ): Promise<ResponseTaskDto[]> {
  //   return this.taskService.getAll([queryCompleted]);
  // }

  // @Post()
  // async post(@Body() new_obj: CreateTaskDto): Promise<ResponseTaskDto> {
  //   return this.taskService.create(new_obj);
  // }

  // @Put()
  // async put(@Body() update_obj: UpdateClassDto): Promise<ResponseTaskDto> {
  //   return this.taskService.update(update_obj);
  // }

  // @Delete()
  // async remove(@Body() id: DeleteTaskDto) {
  //   return this.taskService.remove(id);
  // }
}
