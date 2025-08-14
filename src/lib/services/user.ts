import {prisma} from "../db";
import {hash, compare} from "bcryptjs";
import {User} from "../../generated/prisma";

export interface CreateUserData {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  invite_code?: string;
}

export interface UpdateUserData {
  first_name?: string;
  last_name?: string;
  email?: string;
}

export class UserService {
  /**
   * Create a new user with hashed password
   */
  static async createUser(data: CreateUserData): Promise<User> {
    const hashedPassword = await hash(data.password, 12);

    return prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        first_name: data.first_name,
        last_name: data.last_name,
        invite_code: data.invite_code,
      },
    });
  }

  /**
   * Find a user by email
   */
  static async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: {email},
    });
  }

  /**
   * Find a user by ID
   */
  static async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: {id},
    });
  }

  /**
   * Update user information
   */
  static async updateUser(id: string, data: UpdateUserData): Promise<User> {
    return prisma.user.update({
      where: {id},
      data,
    });
  }

  /**
   * Verify user password
   */
  static async verifyPassword(user: User, password: string): Promise<boolean> {
    return compare(password, user.password);
  }

  /**
   * Mark user email as verified
   */
  static async verifyEmail(id: string): Promise<User> {
    return prisma.user.update({
      where: {id},
      data: {is_email_verified: true},
    });
  }

  /**
   * Update user password
   */
  static async updatePassword(id: string, newPassword: string): Promise<User> {
    const hashedPassword = await hash(newPassword, 12);

    return prisma.user.update({
      where: {id},
      data: {password: hashedPassword},
    });
  }

  /**
   * Delete a user and all associated data
   */
  static async deleteUser(id: string): Promise<User> {
    return prisma.user.delete({
      where: {id},
    });
  }
}
