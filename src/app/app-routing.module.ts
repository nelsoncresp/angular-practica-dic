import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SkeletonComponent } from './layout/skeleton/skeleton.component';
import { HomeComponent } from './pages/home/home.component';

const routes: Routes = [
  {
    path: '',
    component: SkeletonComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'users', loadChildren: () => import('./module/users/users.module').then(m => m.UsersModule) },
      {
        path: 'auth-demo',
        loadChildren: () => import('./module/auth-demo/auth-demo.module').then(m => m.AuthDemoModule)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })], // Hash strategy is safer for local/demo files
  exports: [RouterModule]
})
export class AppRoutingModule {
}
