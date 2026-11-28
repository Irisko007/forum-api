import type { NewUser, User } from "./entity.js";

export interface UserRepository {
  getById(id: number): Promise<User | undefined>;
  getByEmail(email: string): Promise<User | undefined>;
  addUser(user: NewUser): Promise<User>;
}
