import { Component, OnInit, OnDestroy } from '@angular/core';
import { BlogService } from '@app/core/services/blog.service';
import { AuthService } from '@app/core/services/auth.service';
import { Post } from '@app/core/models';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.css']
})
export class PostListComponent implements OnInit, OnDestroy {
  posts: Post[] = [];
  isLoading = false;
  error = '';
  skip = 0;
  limit = 10;
  total = 0;
  private destroy$ = new Subject<void>();

  constructor(
    private blogService: BlogService,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadPosts(): void {
    this.isLoading = true;
    this.error = '';
    this.blogService.getAll(this.skip, this.limit)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.posts = res.data || [];
          this.total = res.pagination?.total || 0;
          this.isLoading = false;
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to load posts';
          this.isLoading = false;
        }
      });
  }

  openPost(post: Post): void {
    this.router.navigate(['/blog', post._id]);
  }

  createNew(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/auth/login'], { queryParams: { returnUrl: '/blog/new' } });
      return;
    }
    this.router.navigate(['/blog/new']);
  }

  nextPage(): void {
    if (this.skip + this.limit < this.total) {
      this.skip += this.limit;
      this.loadPosts();
    }
  }

  prevPage(): void {
    if (this.skip > 0) {
      this.skip = Math.max(0, this.skip - this.limit);
      this.loadPosts();
    }
  }

  getInitials(name?: string): string {
    if (!name) return '?';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  getReadTime(content: string): number {
    const words = content.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200));
  }
}
