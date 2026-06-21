import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { BlogService } from '@app/core/services/blog.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.css']
})
export class PostFormComponent implements OnInit {
  form = new FormGroup({
    title: new FormControl('', Validators.required),
    content: new FormControl('', Validators.required),
  });

  isSubmitting = false;
  isEditing = false;
  postId = '';
  error = '';

  constructor(
    private blogService: BlogService,
    public router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.postId = this.route.snapshot.paramMap.get('id') ?? '';
    this.isEditing = !!this.postId && this.postId !== 'new';

    if (this.isEditing) {
      this.blogService.getById(this.postId).subscribe({
        next: (p) => this.form.patchValue({ title: p.title, content: p.content }),
        error: () => {
          this.error = 'Failed to load post for editing';
        },
      });
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    this.isSubmitting = true;
    this.error = '';

    if (this.isEditing) {
      this.blogService.update(this.postId, this.form.value as any).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.router.navigate(['/blog', this.postId]);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.error = err.error?.message || 'Failed to update post';
        },
      });
    } else {
      this.blogService.create(this.form.value as any).subscribe({
        next: (post) => {
          this.isSubmitting = false;
          this.router.navigate(['/blog', post._id]);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.error = err.error?.message || 'Failed to create post';
        },
      });
    }
  }
}
