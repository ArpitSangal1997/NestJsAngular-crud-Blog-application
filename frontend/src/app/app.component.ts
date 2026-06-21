import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@app/core/services/auth.service';
import { environment } from '@environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  isAuthenticated$ = this.authService.isAuthenticated$;
  docsUrl = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const apiBase = environment.apiUrl.replace(/\/api\/v1\/?$/, '');
    this.docsUrl = `${apiBase}/api/docs`;
  }

  openDocs(event: Event): void {
    event.preventDefault();
    if (this.docsUrl) {
      window.open(this.docsUrl, '_blank', 'noopener,noreferrer');
    }
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
