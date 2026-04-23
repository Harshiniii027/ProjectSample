import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/navbar.component';
import { SidebarComponent } from './shared/sidebar.component';
import { HomepageComponent } from './components/homepage/homepage.component';
import { HotelsComponent } from './components/hotels/hotels.component';
import { HotelDetailComponent } from './components/hotel-detail/hotel-detail.component';
import { BookingFormComponent } from './components/booking-form/booking-form.component';
import { BookingHistoryComponent } from './components/booking-history/booking-history.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { HotelManageComponent } from './components/admin/hotel-manage/hotel-manage.component';
import { RoomManageComponent } from './components/admin/room-manage/room-manage.component';
import { PromotionManageComponent } from './components/admin/promotion-manage/promotion-manage.component';
import { UserManageComponent } from './components/admin/user-manage/user-manage.component';
import { RegisterComponent } from './components/register/register.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { LoginComponent } from './components/login/login.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { ProfileComponent } from './components/profile/profile.component';
import { BookingManageComponent } from './components/admin/booking-manage/booking-manage.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    SidebarComponent,
    HomepageComponent,
    HotelsComponent,
    HotelDetailComponent,
    BookingFormComponent,
    BookingHistoryComponent,
    DashboardComponent,
    HotelManageComponent,
    RoomManageComponent,
    PromotionManageComponent,
    UserManageComponent,
    LoginComponent,
    RegisterComponent,
    UserDashboardComponent,
    ProfileComponent,
    BookingManageComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,//....
    FormsModule//....

  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
