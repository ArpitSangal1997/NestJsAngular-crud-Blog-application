import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogService } from '@app/core/services/blog.service';
import { AuthService } from '@app/core/services/auth.service';
import { Post } from '@app/core/models';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-post-detail',
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.css']
})
export class PostDetailComponent implements OnInit, OnDestroy {
  post?: Post;
  isLoading = false;
  error = '';
  isAuthenticated = false;
  private destroy$ = new Subject<void>();

  commentForm = new FormGroup({ content: new FormControl('', Validators.required) });

  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService,
    private authService: AuthService,
    private router: Router,
  ) {}

  edit(): void {
    if (!this.post) return;
    this.router.navigate(['/blog', this.post._id, 'edit']);
  }

  delete(): void {
    if (!this.post) return;
    if (!confirm('Delete this post?')) return;
    this.blogService.delete(this.post._id!).subscribe({
      next: () => this.router.navigate(['/blog']),
      error: (e) => {
        this.error = e.error?.message || 'Failed to delete post';
      },
    });
  }

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
    this.authService.isAuthenticated$
      .pipe(takeUntil(this.destroy$))
      .subscribe((auth) => (this.isAuthenticated = auth));

    const id = this.route.snapshot.paramMap.get('id')!;
    this.load(id);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  load(id: string): void {
    this.isLoading = true;
    this.error = '';
    this.blogService.getById(id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (p) => {
        this.post = p;
        this.isLoading = false;
      },
      error: () => {
        this.error = 'Failed to load post';
        this.isLoading = false;
      },
    });
  }

  requireAuth(action: () => void): void {
    if (!this.isAuthenticated) {
      this.router.navigate(['/auth/login'], {
        queryParams: { returnUrl: this.router.url },
      });
      return;
    }
    action();
  }

  submitComment(): void {
    if (this.commentForm.invalid || !this.post) return;
    this.requireAuth(() => {
      this.blogService.addComment(this.post!._id!, this.commentForm.value as any).subscribe({
        next: () => {
          this.commentForm.reset();
          this.load(this.post!._id!);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to add comment';
        },
      });
    });
  }

  like(): void {
    if (!this.post) return;
    this.requireAuth(() => {
      this.blogService.like(this.post!._id!).subscribe({
        next: () => this.load(this.post!._id!),
        error: (e) => {
          this.error = e.error?.message || 'Failed to like post';
        },
      });
    });
  }

  unlike(): void {
    if (!this.post) return;
    this.requireAuth(() => {
      this.blogService.unlike(this.post!._id!).subscribe({
        next: () => this.load(this.post!._id!),
        error: (e) => {
          this.error = e.error?.message || 'Failed to unlike post';
        },
      });
    });
  }

  getInitials(name?: string): string {
    if (!name) return '?';
    return name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();
  }

  getReadTime(content: string): number {
    return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
  }
}
