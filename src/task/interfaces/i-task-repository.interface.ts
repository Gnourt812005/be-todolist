import { TaskModel } from '../models/task.model';

export interface ITaskRepository {
  getAllByUserId(userId: string, completed?: boolean): Promise<TaskModel[]>;
  getByIdAndUserId(id: string, userId: string): Promise<TaskModel | null>;
  get(id: string): Promise<TaskModel | null>;
  create(task: TaskModel): Promise<TaskModel | null>;
  update(task: TaskModel): Promise<TaskModel | null>;
  delete(id: string): Promise<TaskModel | null>;
  deleteByIdAndUserId(id: string, userId: string): Promise<TaskModel | null>;
}