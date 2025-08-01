import { UserModel } from "../models/user.model";

export interface IUserRepository {
  get(id: string): Promise<UserModel | null>;
  getByEmail(email: string): Promise<UserModel | null>;
  create(user: UserModel): Promise<UserModel | null>;
  // delete(user: UserModel): Promise<UserModel | null>;
  // update(user: UserModel): Promise<UserModel | null>; 
}