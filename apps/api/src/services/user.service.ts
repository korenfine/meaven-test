import { User, CreateUserRequest, UpdateUserRequest } from '../models/user.interface';
import { UserStorage } from '../storages/storage.interface';
import { fetchGender } from '../api/genderizeApi';
import { fetchRandomUser } from '../api/randomUserApi';
import inMemoryUserStorage from '../storages/inMemoryStorage';

class UserService {
  constructor(private storage: UserStorage) {}

  async createUser(data: CreateUserRequest): Promise<User> {
    const id = Date.now().toString();
    const user: User = {
      id,
      username: data.username,
      successfulSteps: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await this.enrichUserData(user);
    await this.storage.createUser(user);
    return user;
  }

  async updateUser(id: string, data: UpdateUserRequest): Promise<User | null> {
    const user = await this.storage.getUser(id);
    if (!user) return null;

    user.successfulSteps = data.successfulSteps;
    user.updatedAt = new Date();
    await this.storage.updateUser(user);

    return user;
  }

  async getUser(id: string): Promise<User | null> {
    return this.storage.getUser(id) || null;
  }

  async getUserByUsername(username: string): Promise<User | null> {
    return this.storage.getUserByUsername(username);
  }

  async getAllUsers(): Promise<User[]> {
    return this.storage.getAllUsers()
  }


  private async enrichUserData(user: User): Promise<void> {
    try {
      const genderResponse = await fetchGender(user.username);
      user.gender = genderResponse.probability > 0.95 ? genderResponse.gender : 'undetermined';

      const randomUserResponse = await fetchRandomUser(user.gender);
      if (randomUserResponse.results.length > 0) {
        user.mockData = randomUserResponse.results[0];
      }
    } catch (err) {
      console.error('Failed to enrich user data', err);
    }
  }
}

export default new UserService(inMemoryUserStorage)
