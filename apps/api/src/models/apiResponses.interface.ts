// src/models/apiResponses.interface.ts

// Response shape from Genderize.io API
export interface GenderizeResponse {
    name: string;
    gender?: 'male' | 'female';
    probability: number;  // Confidence level (0 to 1)
    count: number;        // Number of data entries used for prediction
  }
  
  // Response shape from Random User Generator API
  export interface RandomUserResponse {
    results: RandomUserResult[];
    info: {
      seed: string;
      results: number;
      page: number;
      version: string;
    };
  }
  
  // Individual user result from Random User Generator API
  export interface RandomUserResult {
    gender: string;
    name: {
      title: string;
      first: string;
      last: string;
    };
    location: {
      street: {
        number: number;
        name: string;
      };
      city: string;
      state: string;
      country: string;
      postcode: string | number;
      coordinates?: {
        latitude: string;
        longitude: string;
      };
      timezone?: {
        offset: string;
        description: string;
      };
    };
    email: string;
    login: {
      uuid: string;
      username: string;
      password?: string;
      salt?: string;
      md5?: string;
      sha1?: string;
      sha256?: string;
    };
    dob: {
      date: string;  // ISO Date string
      age: number;
    };
    registered: {
      date: string;
      age: number;
    };
    phone: string;
    cell: string;
    id: {
      name: string;
      value: string | null;
    };
    picture: {
      large: string;
      medium: string;
      thumbnail: string;
    };
    nat: string;
  }
  