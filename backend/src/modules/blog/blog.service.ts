import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './entities/post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class BlogService {
  private readonly logger = new Logger(BlogService.name);

  constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) {}

  async create(createPostDto: CreatePostDto, authorId: string) {
    const created = await this.postModel.create({ ...createPostDto, author: authorId });
    return created;
  }

  async findAll(skip = 0, limit = 10) {
    const posts = await this.postModel
      .find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .lean();

    const total = await this.postModel.countDocuments();

    return { data: posts, pagination: { total, skip, limit } };
  }

  async findOne(id: string) {
    const post = await this.postModel.findById(id).lean();
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async addComment(postId: string, dto: CreateCommentDto, authorId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    post.comments.push({ author: authorId, content: dto.content });
    await post.save();
    return post;
  }

  async like(postId: string, userId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    if (!post.likes.includes(userId)) {
      post.likes.push(userId);
      await post.save();
    }
    return { likes: post.likes.length };
  }

  async unlike(postId: string, userId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    post.likes = post.likes.filter((id) => id !== userId);
    await post.save();
    return { likes: post.likes.length };
  }

  async update(postId: string, updateData: Partial<Post>, userId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    if (post.author.toString() !== userId.toString()) {
      throw new NotFoundException('Post not found or access denied');
    }

    Object.assign(post, updateData, { updatedAt: new Date() });
    await post.save();
    return post;
  }

  async remove(postId: string, userId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    if (post.author.toString() !== userId.toString()) {
      throw new NotFoundException('Post not found or access denied');
    }

    await this.postModel.findByIdAndDelete(postId);
    return { message: 'Post deleted' };
  }
}
