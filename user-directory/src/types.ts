// User interface
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer'; // union type
  active: boolean;
}

// API response type
export type UserApiResponse = {
  data: User[];
  error?: string;
};

// Status union type
export type Status = 'idle' | 'loading' | 'error' | 'success';
