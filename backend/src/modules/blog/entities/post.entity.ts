import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Comment, CommentSchema } from './comment.entity';

export type PostDocument = HydratedDocument<Post>;

@Schema({ timestamps: true })
export class Post {
  @ApiProperty({ description: 'Post id' })
  _id?: string;

  @Prop({ required: true })
  @ApiProperty({ description: 'Post title' })
  title: string;

  @Prop({ required: true })
  @ApiProperty({ description: 'Post content' })
  content: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  @ApiProperty({ description: 'Author user id' })
  author: string;

  @Prop({ type: [String], default: [] })
  @ApiProperty({ description: 'List of user ids who liked this post' })
  likes: string[];

  @Prop({ type: [CommentSchema], default: [] })
  @ApiProperty({ description: 'Comments on the post' })
  comments: Comment[];

  @Prop({ type: Date, default: Date.now })
  createdAt?: Date;

  @Prop({ type: Date, default: Date.now })
  updatedAt?: Date;
}

export const PostSchema = SchemaFactory.createForClass(Post);
