import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { Post, CreatePostDto, CreateCommentDto, ApiResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class BlogService {
  private apiUrl = `${environment.apiUrl}/posts`;

  constructor(private http: HttpClient) {}

  getAll(skip = 0, limit = 10): Observable<ApiResponse<Post[]>> {
    const params = new HttpParams().set('skip', skip.toString()).set('limit', limit.toString());
    return this.http.get<ApiResponse<Post[]>>(this.apiUrl, { params });
  }

  getById(id: string): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`);
  }

  create(dto: CreatePostDto): Observable<Post> {
    return this.http.post<Post>(this.apiUrl, dto);
  }

  update(id: string, dto: Partial<CreatePostDto>) {
    return this.http.patch<Post>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }

  addComment(postId: string, dto: CreateCommentDto) {
    return this.http.post(`${this.apiUrl}/${postId}/comments`, dto);
  }

  like(postId: string) {
    return this.http.post(`${this.apiUrl}/${postId}/like`, {});
  }

  unlike(postId: string) {
    return this.http.post(`${this.apiUrl}/${postId}/unlike`, {});
  }
}
