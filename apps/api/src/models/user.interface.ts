// src/models/user.interface.ts

export interface User {
  id: string;
  username: string;
  successfulSteps: number;
  gender?: 'male' | 'female' | 'undetermined'; // from Genderize API
  mockData?: RandomUserResult; // from Random User API
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserRequest {
  username: string;
}

export interface UpdateUserRequest {
  successfulSteps: number;
}

// Optional: define the shape of RandomUser API response you keep
export interface RandomUserResult {
  gender: string;
  name: {
    title: string;
    first: string;
    last: string;
  };
  location: {
    street: { number: number; name: string };
    city: string;
    state: string;
    country: string;
    postcode: string | number;
  };
  email: string;
  login: {
    uuid: string;
    username: string;
  };
  dob: { date: string; age: number };
  registered: { date: string; age: number };
  phone: string;
  cell: string;
  id: { name: string; value: string | null };
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
  nat: string;
}
