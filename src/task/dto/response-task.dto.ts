import { IsString, IsDateString, IsBoolean, IsUUID } from 'class-validator';

export class ResponseTaskDto {
  @IsUUID()
  id: string;
  
  @IsString()
  title: string;
  
  @IsString()
  desciption: string;
  
  @IsBoolean()
  completed: boolean;
  
  @IsDateString()
  startAt: string;
  
  @IsDateString()
  endAt: string;
}
