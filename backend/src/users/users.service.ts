import { Injectable, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from './user.schema';

/**
 * User Service
 * Manages user CRUD operations and password validation
 */
@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  /**
   * Creates new user with hashed password
   * @param email - User email (will be lowercased and trimmed)
   * @param name - User name (min 3 chars)
   * @param password - Plain password (hashed with bcrypt salt rounds: 10)
   * @returns Created user document
   * @throws ConflictException if email already exists
   */
  async create(email: string, name: string, password: string): Promise<User> {
    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new this.userModel({ email, name, password: hashedPassword });
    return user.save();
  }

  /**
   * Finds user by email address
   * @param email - User's email
   * @returns User document or null if not found
   */
  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email });
  }

  /**
   * Finds user by MongoDB ID
   * @param id - User's MongoDB ObjectId
   * @returns User document or null if not found
   */
  async findById(id: string): Promise<User | null> {
    return this.userModel.findById(id);
  }

  /**
   * Validates password against stored hash
   * @param password - Plain text password to check
   * @param hashedPassword - Bcrypt hashed password from database
   * @returns true if password matches
   */
  async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }
}
