import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';
import { User } from 'src/user/schema/user.schema';
export type TaskDocument = HydratedDocument<Task>;

@Schema()
export class Task {
  @Prop({
    required: true,
    trim: true,
  })
  title: string;

  @Prop({})
  description: string;

  @Prop({})
  completed: boolean;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  })
  users: Types.ObjectId | User;

  @Prop({ default: Date.now })
  startAt: Date;

  @Prop({ default: Date.now })
  endAt: Date;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
