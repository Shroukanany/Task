import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * User MongoDB Schema
 * Stores user credentials with automatic timestamps (createdAt, updatedAt)
 */
@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, minlength: 3, trim: true })
  name: string;

  @Prop({ required: true })
  password: string; // Stored as bcrypt hash
}

export const UserSchema = SchemaFactory.createForClass(User);
