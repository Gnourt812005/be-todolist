export class TaskModel {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  users: string; // User ID
  startAt: Date;
  endAt: Date;
  createdAt: Date;

  constructor(data: Partial<TaskModel>) {
    this.id = data.id || '';
    this.title = data.title || '';
    this.description = data.description || '';
    this.completed = data.completed || false;
    this.users = data.users || '';
    this.startAt = data.startAt || new Date();
    this.endAt = data.endAt || new Date();
    this.createdAt = data.createdAt || new Date();
  }
}
