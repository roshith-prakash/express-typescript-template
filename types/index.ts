// Add types for TypeScript

export interface DemoUser {
  id: string;
  name: string;
  email: string;
}

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
