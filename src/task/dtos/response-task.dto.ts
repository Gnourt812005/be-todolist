import { Transform } from 'class-transformer';
import { IsString, IsDateString, IsBoolean, IsUUID } from 'class-validator';

export class ResponseTaskDto {
  // @Transform(({ obj }) => obj._id?.toString || obj.id)
  @IsString()
  id: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsBoolean()
  completed: boolean;

  // @Transform(({ value }) =>
  //   value instanceof Date ? value.toISOString() : value,
  // )
  @IsDateString()
  startAt: string;

  // @Transform(({ value }) =>
  //   value instanceof Date ? value.toISOString() : value,
  // )
  @IsDateString()
  endAt: string;
}
