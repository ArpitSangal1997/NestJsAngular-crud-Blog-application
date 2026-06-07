import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@app/core/services/auth.service';
import { environment } from '@environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  isAuthenticated$ = this.authService.isAuthenticated$;
  docsUrl: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    try {
      // derive backend origin from configured apiUrl
      const origin = new URL(environment.apiUrl).origin;
      this.docsUrl = `${origin}/api/docs`;
    } catch (err) {
      this.docsUrl = '/api/docs';
    }
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
