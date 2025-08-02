import { User } from "@prisma/client";

export type UserResponse = {
  name: string;
  username: string;
  email: string;
  token?: string;
};

export type CreateUserRequest = {
  name: string;
  username: string;
  email: string;
  password: string;
};

export type LoginUserRequest = {
  username: string;
  password: string;
  // name?: string;
  // email?: string;
};

export type UpdateUserRequest = {
  name?: string;
  email?: string;
  password?: string;
};

export function toUserResponse(user: User): UserResponse {
  return {
    name: user.name,
    username: user.username,
    email: user.email,
  };
}
