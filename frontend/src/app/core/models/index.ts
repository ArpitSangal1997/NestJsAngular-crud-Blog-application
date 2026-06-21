export interface User {
  _id?: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateUserDto {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phone?: string;
  address?: string;
}

export interface UpdateUserDto {
  email?: string;
  firstName?: string;
  lastName?: string;
  password?: string;
  phone?: string;
  address?: string;
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  statusCode?: number;
  pagination?: {
    total: number;
    skip: number;
    limit: number;
  };
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Comment {
  author: string;
  authorId?: string;
  authorName?: string;
  content: string;
  createdAt?: Date;
}

export interface Post {
  _id?: string;
  title: string;
  content: string;
  author: string;
  authorId?: string;
  authorName?: string;
  likes?: string[];
  comments?: Comment[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreatePostDto {
  title: string;
  content: string;
}

export interface CreateCommentDto {
  content: string;
}
