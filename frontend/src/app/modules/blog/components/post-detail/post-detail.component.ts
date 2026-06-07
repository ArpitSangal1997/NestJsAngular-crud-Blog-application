import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogService } from '@app/core/services/blog.service';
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
  private destroy$ = new Subject<void>();

  commentForm = new FormGroup({ content: new FormControl('', Validators.required) });

  constructor(private route: ActivatedRoute, private blogService: BlogService, private router: Router) {}

  edit(): void {
    if (!this.post) return;
    // navigate to edit route
    this.router.navigate([`/blog/${this.post._id}/edit`]);
  }

  delete(): void {
    if (!this.post) return;
    if (!confirm('Delete this post?')) return;
    this.blogService.delete(this.post._id!).subscribe({
      next: () => this.router.navigate(['/blog']),
      error: (e) => console.error(e)
    });
  }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.load(id);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  load(id: string): void {
    this.isLoading = true;
    this.blogService.getById(id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (p) => { this.post = p; this.isLoading = false; },
      error: (err) => { this.error = 'Failed to load post'; console.error(err); this.isLoading = false; }
    });
  }

  submitComment(): void {
    if (this.commentForm.invalid || !this.post) return;
    this.blogService.addComment(this.post._id!, this.commentForm.value as any).subscribe({
      next: () => this.load(this.post!._id!),
      error: (err) => { console.error(err); this.error = 'Failed to add comment'; }
    });
  }

  like(): void {
    if (!this.post) return;
    this.blogService.like(this.post._id!).subscribe({ next: () => this.load(this.post!._id!), error: (e) => console.error(e) });
  }

  unlike(): void {
    if (!this.post) return;
    this.blogService.unlike(this.post._id!).subscribe({ next: () => this.load(this.post!._id!), error: (e) => console.error(e) });
  }
}
