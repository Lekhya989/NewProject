import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { Register } from './modules/auth/features/register/register';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './modules/auth/features/login/login';
import { ReactiveFormsModule, FormsModule} from '@angular/forms';
import { Homepage } from './modules/homepage/homepage';
import { PageFooter } from './common/components/page-footer/page-footer';
import { PageHeader } from './common/components/page-header/page-header';
import { PageSidenav } from './common/components/page-side-nav/page-side-nav';
import { PageNotFound } from './common/components/page-not-found/page-not-found';
import { UpcomingBookings} from './common/components/upcoming-bookings/upcoming-bookings';
import { AdminLayout } from './modules/admin/shared/components/admin-layout/admin-layout';
import { UserLayout } from './modules/user/shared/components/user-layout/user-layout';
import { CookieService } from 'ngx-cookie-service';
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './common/interceptor/auth.interceptor';
import { JWT_OPTIONS, JwtHelperService } from '@auth0/angular-jwt';


@NgModule({
  declarations: [
    App,
    Homepage,
    UserLayout,
  ],

   providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    {
      provide:JWT_OPTIONS,
      useValue:JWT_OPTIONS
    },
    JwtHelperService
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    PageHeader,
    PageFooter,
    PageNotFound,
    PageSidenav,
    UpcomingBookings,
    HttpClientModule,
  


  ],
  
  bootstrap: [App]
})
export class AppModule { }
