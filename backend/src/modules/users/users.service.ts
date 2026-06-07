import { Injectable, BadRequestException, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, UserDocument } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(createUserDto: CreateUserDto): Promise<Omit<User, 'password'>> {
    try {
      // Check if user already exists
      const existingUser = await this.userModel.findOne({
        email: createUserDto.email.toLowerCase(),
      });

      if (existingUser) {
        throw new BadRequestException('User with this email already exists');
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

      // Create user
      const user = await this.userModel.create({
        ...createUserDto,
        email: createUserDto.email.toLowerCase(),
        password: hashedPassword,
      });

      this.logger.log(`User created: ${user.email}`);

      // Return user without password
      const result = user.toObject();
      delete result.password;
      return result;
    } catch (error) {
      this.logger.error(`Error creating user: ${(error as Error).message}`);
      throw error;
    }
  }

  async findAll(skip = 0, limit = 10): Promise<any> {
    try {
      const users = await this.userModel
        .find()
        .select('-password')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      const total = await this.userModel.countDocuments();

      return {
        data: users,
        pagination: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      this.logger.error(`Error finding users: ${(error as Error).message}`);
      throw error;
    }
  }

  async findOne(id: string): Promise<Omit<User, 'password'>> {
    try {
      const user = await this.userModel.findById(id).select('-password');

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      return user;
    } catch (error) {
      this.logger.error(`Error finding user: ${(error as Error).message}`);
      throw error;
    }
  }

  async findByEmail(email: string): Promise<User> {
    try {
      const user = await this.userModel.findOne({
        email: email.toLowerCase(),
      });

      if (!user) {
        throw new NotFoundException(`User with email ${email} not found`);
      }

      return user;
    } catch (error) {
      this.logger.error(`Error finding user by email: ${(error as Error).message}`);
      throw error;
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<Omit<User, 'password'>> {
    try {
      // If updating password, hash it
      const updateData = { ...updateUserDto };
      if (updateData.password) {
        updateData.password = await bcrypt.hash(updateData.password, 10);
      }

      const user = await this.userModel.findByIdAndUpdate(id, updateData, {
        new: true,
      });

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      this.logger.log(`User updated: ${user.email}`);

      // Return user without password
      const result = user.toObject();
      delete result.password;
      return result;
    } catch (error) {
      this.logger.error(`Error updating user: ${(error as Error).message}`);
      throw error;
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const user = await this.userModel.findByIdAndDelete(id);

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      this.logger.log(`User deleted: ${user.email}`);

      return { message: 'User successfully deleted' };
    } catch (error) {
      this.logger.error(`Error deleting user: ${(error as Error).message}`);
      throw error;
    }
  }

  async validatePassword(email: string, password: string): Promise<boolean> {
    try {
      const user = await this.findByEmail(email);
      return await bcrypt.compare(password, user.password);
    } catch (error) {
      this.logger.error(`Error validating password: ${(error as Error).message}`);
      return false;
    }
  }
}
