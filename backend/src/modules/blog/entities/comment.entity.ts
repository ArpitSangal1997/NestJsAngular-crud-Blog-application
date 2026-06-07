import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';

@Schema({ _id: true, timestamps: { createdAt: true, updatedAt: false } })
export class Comment {
  @ApiProperty({ description: 'Comment author id' })
  @Prop({ required: true })
  author: string;

  @ApiProperty({ description: 'Comment content' })
  @Prop({ required: true })
  content: string;

  @ApiProperty({ description: 'Comment creation date' })
  createdAt?: Date;
}

export const CommentSchema = SchemaFactory.createForClass(Comment);
