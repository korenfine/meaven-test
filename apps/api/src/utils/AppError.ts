export class AppError extends Error {
    statusCode: number;
  
    constructor(message: string, statusCode: number = 500) {
      super(message);
      this.statusCode = statusCode;
      Object.setPrototypeOf(this, AppError.prototype);
    }
  }
  
  export const isAppError = (error: unknown): error is AppError => {
    return error instanceof AppError;
  };
  