import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { BlogService } from '@app/core/services/blog.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.css']
})
export class PostFormComponent {
  form = new FormGroup({
    title: new FormControl('', Validators.required),
    content: new FormControl('', Validators.required),
  });

  isSubmitting = false;
  error = '';

  constructor(private blogService: BlogService, private router: Router) {}

  ngOnInit(): void {
    const id = this.router.url.split('/').pop();
    // if editing, load post
    if (id && id !== 'new') {
      this.blogService.getById(id).subscribe({ next: (p) => this.form.patchValue({ title: p.title, content: p.content }) });
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    this.isSubmitting = true;
    this.error = '';
    const currentId = this.router.url.split('/').pop();
    if (currentId && currentId !== 'new') {
      this.blogService.update(currentId, this.form.value as any).subscribe({
        next: () => { this.isSubmitting = false; this.router.navigate(['/blog', currentId]); },
        error: (err) => { this.isSubmitting = false; this.error = 'Failed to update post'; console.error(err); }
      });
    } else {
      this.blogService.create(this.form.value as any).subscribe({
        next: () => { this.isSubmitting = false; this.router.navigate(['/blog']); },
        error: (err) => { this.isSubmitting = false; this.error = 'Failed to create post'; console.error(err); }
      });
    }
  }
}
