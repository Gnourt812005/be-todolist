import { IsString, IsDateString, IsBoolean } from 'class-validator';
import { ResponseTaskDto } from './response-task.dto';
import { PartialType, PickType } from '@nestjs/swagger';
// import { PartialType } from '@nestjs/mapped-types';

export class CreateTaskDto extends PickType(ResponseTaskDto, [
  'title',
  'description',
  'completed',
  'startAt',
  'endAt',
]) {}

// export class CreateTaskDto {
//   @IsString()
//   title: string;

//   @IsString()
//   desciption: string;

//   @IsBoolean()
//   completed: boolean;

//   @IsDateString()
//   startAt: string;

//   @IsDateString()
//   endAt: string;
// }
