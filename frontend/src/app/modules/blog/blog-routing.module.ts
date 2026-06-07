import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostListComponent } from './components/post-list/post-list.component';
import { PostFormComponent } from './components/post-form/post-form.component';
import { PostDetailComponent } from './components/post-detail/post-detail.component';
import { AuthGuard } from '@app/core/guards/auth.guard';

const routes: Routes = [
  { path: '', component: PostListComponent },
  { path: 'new', component: PostFormComponent, canActivate: [AuthGuard] },
  { path: ':id', component: PostDetailComponent },
  { path: ':id/edit', component: PostFormComponent, canActivate: [AuthGuard] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BlogRoutingModule {}
