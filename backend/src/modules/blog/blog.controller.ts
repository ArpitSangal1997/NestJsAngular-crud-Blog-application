import {
  Controller,
  Post as HttpPost,
  Get,
  Patch,
  Param,
  Body,
  Query,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BlogService } from './blog.service';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Blog')
@Controller('api/v1/posts')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @HttpPost()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create a post' })
  @ApiResponse({ status: 201, description: 'Post created' })
  async create(@Body() dto: CreatePostDto, @CurrentUser() user: any) {
    const authorId = user?.id ?? user?._id ?? user?.sub ?? '';
    return this.blogService.create(dto, authorId);
  }

  @Get()
  @ApiOperation({ summary: 'List posts' })
  @ApiResponse({ status: 200, description: 'Posts retrieved' })
  async findAll(@Query('skip') skip = 0, @Query('limit') limit = 10) {
    return this.blogService.findAll(Number(skip), Number(limit));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get post by id' })
  async findOne(@Param('id') id: string) {
    return this.blogService.findOne(id);
  }

  @HttpPost(':id/comments')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Add comment to a post' })
  async addComment(
    @Param('id') id: string,
    @Body() dto: CreateCommentDto,
    @CurrentUser() user: any,
  ) {
    const authorId = user?.id ?? user?._id ?? user?.sub ?? '';
    return this.blogService.addComment(id, dto, authorId);
  }

  @HttpPost(':id/like')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Like a post' })
  async like(@Param('id') id: string, @CurrentUser() user: any) {
    const userId = user?.id ?? user?._id ?? user?.sub ?? '';
    return this.blogService.like(id, userId);
  }

  @HttpPost(':id/unlike')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Unlike a post' })
  async unlike(@Param('id') id: string, @CurrentUser() user: any) {
    const userId = user?.id ?? user?._id ?? user?.sub ?? '';
    return this.blogService.unlike(id, userId);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update a post' })
  async update(
    @Param('id') id: string,
    @Body() updateData: UpdatePostDto,
    @CurrentUser() user: any,
  ) {
    const userId = user?.id ?? user?._id ?? user?.sub ?? '';
    return this.blogService.update(id, updateData, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete a post' })
  async remove(@Param('id') id: string, @CurrentUser() user: any) {
    const userId = user?.id ?? user?._id ?? user?.sub ?? '';
    return this.blogService.remove(id, userId);
  }
}
