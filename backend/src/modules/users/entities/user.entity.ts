import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @ApiProperty({ description: 'User ID' })
  _id?: string;

  @Prop({ required: true, unique: true, lowercase: true })
  @ApiProperty({ description: 'User email address' })
  email: string;

  @Prop({ required: true })
  @ApiProperty({ description: 'User first name' })
  firstName: string;

  @Prop({ required: true })
  @ApiProperty({ description: 'User last name' })
  lastName: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  @ApiProperty({ description: 'User phone number' })
  phone?: string;

  @Prop()
  @ApiProperty({ description: 'User address' })
  address?: string;

  @Prop({ default: true })
  @ApiProperty({ description: 'User account active status' })
  isActive: boolean;

  @Prop({ type: Date, default: Date.now })
  @ApiProperty({ description: 'User creation date' })
  createdAt?: Date;

  @Prop({ type: Date, default: Date.now })
  @ApiProperty({ description: 'User last update date' })
  updatedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
