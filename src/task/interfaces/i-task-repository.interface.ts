export interface ITaskRepository {
  getAllByUserId(userId: string): Promise<TaskSchema[] | null>;
  get(id: string): Promise<TaskSchema | null>;
  create(task: TaskSchema): Promise<TaskSchema | null>;
  update(task: TaskSchema): Promise<TaskSchema | null>;
  delete(id: string): Promise<TaskSchema | null>;
}