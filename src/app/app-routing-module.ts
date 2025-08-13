import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Homepage } from './modules/homepage/homepage';
import { PageNotFound } from './common/components/page-not-found/page-not-found';
import { authGuard } from './common/guards/auth-guard'; 

const routes: Routes = [
  

  {
    path: 'auth',
    loadChildren: () =>
      import('./modules/auth/auth-module').then((m) => m.AuthModule),
  },

  {
  path: 'admin',
  canActivate: [authGuard],
  data: { userType: ['ADMIN'] },
  loadChildren: () => import('./modules/admin/admin-module').then(m => m.AdminModule)
},
{
  path: 'user',
  canActivate: [authGuard],
  data: { userType: ['USER'] },
  loadChildren: () => import('./modules/user/user-module').then(m => m.UserModule)
},

  { path: '', component: Homepage },

  { path: '**', component: PageNotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
