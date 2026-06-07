import { Component, OnInit, OnDestroy } from '@angular/core';
import { BlogService } from '@app/core/services/blog.service';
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

  constructor(private blogService: BlogService, private router: Router) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadPosts(): void {
    this.isLoading = true;
    this.blogService.getAll(this.skip, this.limit)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.posts = res.data || [];
          this.total = res.pagination?.total || 0;
          this.isLoading = false;
        },
        error: (err) => {
          this.error = 'Failed to load posts';
          console.error(err);
          this.isLoading = false;
        }
      });
  }

  openPost(post: Post): void {
    this.router.navigate(['/blog', post._id]);
  }

  createNew(): void {
    this.router.navigate(['/blog/new']);
  }
}
