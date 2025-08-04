import { User } from "../models/user.interface";
import { UserStorage } from "./storage.interface";

class InMemoryUserStorage implements UserStorage {
    private users: Map<string, User> = new  Map();
  
    async createUser(user: User): Promise<void> {
      this.users.set(user.id, user);
    }
  
    async updateUser(user: User): Promise<void> {
      this.users.set(user.id, user);
    }
  
    async getUser(id: string): Promise<User | null> {
      return this.users.get(id) || null;
    }
  
    async getUserByUsername(username: string): Promise<User | null> {
      for (const user of this.users.values()) {
        if (user.username === username) {
          return user;
        }
      }
      return null;
    }
  
    async getAllUsers(): Promise<User[]> {
      return Array.from(this.users.values()).sort((a, b) => b.successfulSteps - a.successfulSteps);
    }
  }
  
  export default new InMemoryUserStorage