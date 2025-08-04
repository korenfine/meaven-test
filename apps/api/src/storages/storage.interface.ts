import { User } from "../models/user.interface";

export interface UserStorage {
    createUser(user: User): Promise<void>;
    updateUser(user: User): Promise<void>;
    getUser(id: string): Promise<User | null>;
    getUserByUsername(username: string): Promise<User | null>;
    getAllUsers(): Promise<User[]>;
  }
  