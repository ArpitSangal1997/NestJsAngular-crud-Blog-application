import { Injectable, NotFoundException, ForbiddenException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './entities/post.entity';
import { User, UserDocument } from '../users/entities/user.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class BlogService {
  private readonly logger = new Logger(BlogService.name);

  constructor(
    @InjectModel(Post.name) private postModel: Model<PostDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  private async enrichPosts(posts: any[]): Promise<any[]> {
    const authorIds = new Set<string>();
    for (const post of posts) {
      if (post.author) {
        authorIds.add(String(post.author._id ?? post.author));
      }
      for (const comment of post.comments ?? []) {
        if (comment.author) {
          authorIds.add(String(comment.author));
        }
      }
    }

    const users = await this.userModel
      .find({ _id: { $in: [...authorIds] } })
      .select('firstName lastName email')
      .lean();

    const userMap = new Map(users.map((u) => [String(u._id), u]));

    return posts.map((post) => this.enrichPostWithUsers(post, userMap));
  }

  private enrichPostWithUsers(post: any, userMap: Map<string, any>): any {
    const authorUser = userMap.get(String(post.author?._id ?? post.author));
    return {
      ...post,
      authorId: String(post.author?._id ?? post.author),
      authorName: authorUser
        ? `${authorUser.firstName} ${authorUser.lastName}`.trim()
        : 'Unknown',
      comments: (post.comments ?? []).map((comment: any) => {
        const commentUser = userMap.get(String(comment.author));
        return {
          ...comment,
          authorId: String(comment.author),
          authorName: commentUser
            ? `${commentUser.firstName} ${commentUser.lastName}`.trim()
            : 'Unknown',
        };
      }),
    };
  }

  async create(createPostDto: CreatePostDto, authorId: string) {
    const created = await this.postModel.create({ ...createPostDto, author: authorId });
    const [enriched] = await this.enrichPosts([created.toObject()]);
    return enriched;
  }

  async findAll(skip = 0, limit = 10) {
    const posts = await this.postModel
      .find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .lean();

    const total = await this.postModel.countDocuments();
    const data = await this.enrichPosts(posts);

    return { data, pagination: { total, skip, limit } };
  }

  async findOne(id: string) {
    const post = await this.postModel.findById(id).lean();
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    const [enriched] = await this.enrichPosts([post]);
    return enriched;
  }

  async addComment(postId: string, dto: CreateCommentDto, authorId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    post.comments.push({ author: authorId, content: dto.content } as any);
    await post.save();
    return this.findOne(postId);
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

  async update(postId: string, updateData: UpdatePostDto, userId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    if (post.author.toString() !== userId.toString()) {
      throw new ForbiddenException('You can only edit your own posts');
    }

    Object.assign(post, updateData, { updatedAt: new Date() });
    await post.save();
    return this.findOne(postId);
  }

  async remove(postId: string, userId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) throw new NotFoundException('Post not found');

    if (post.author.toString() !== userId.toString()) {
      throw new ForbiddenException('You can only delete your own posts');
    }

    await this.postModel.findByIdAndDelete(postId);
    return { message: 'Post deleted' };
  }
}
