import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '@app/core/services/user.service';
import { User } from '@app/core/models';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit, OnDestroy {
  users: User[] = [];
  isLoading = false;
  errorMessage = '';
  skip = 0;
  limit = 10;
  total = 0;
  private destroy$ = new Subject<void>();

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.userService.getAll(this.skip, this.limit)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.users = response.data || [];
          this.total = response.pagination?.total || 0;
          this.isLoading = false;
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = 'Failed to load users';
          console.error('Error loading users:', error);
        }
      });
  }

  onEdit(user: User): void {
    this.router.navigate(['/users', user._id, 'edit']);
  }

  onDelete(user: User): void {
    if (confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) {
      this.userService.delete(user._id!)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.loadUsers();
          },
          error: (error) => {
            this.errorMessage = 'Failed to delete user';
            console.error('Error deleting user:', error);
          }
        });
    }
  }

  onCreateNew(): void {
    this.router.navigate(['/users/new']);
  }

  onNextPage(): void {
    if (this.skip + this.limit < this.total) {
      this.skip += this.limit;
      this.loadUsers();
    }
  }

  onPreviousPage(): void {
    if (this.skip > 0) {
      this.skip -= this.limit;
      this.loadUsers();
    }
  }

  get currentPage(): number {
    return Math.floor(this.skip / this.limit) + 1;
  }

  get totalPages(): number {
    return Math.ceil(this.total / this.limit);
  }
}
