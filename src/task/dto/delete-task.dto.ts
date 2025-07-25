import { ResponseTaskDto } from './response-task.dto';
import { PickType } from '@nestjs/swagger';

export class DeleteTaskDto extends PickType(ResponseTaskDto, ["id"]) {}

