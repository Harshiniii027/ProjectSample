import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';
import { HomepageComponent } from './components/homepage/homepage.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { HotelsComponent } from './components/hotels/hotels.component';
import { HotelDetailComponent } from './components/hotel-detail/hotel-detail.component';
import { BookingFormComponent } from './components/booking-form/booking-form.component';
import { BookingHistoryComponent } from './components/booking-history/booking-history.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { HotelManageComponent } from './components/admin/hotel-manage/hotel-manage.component';
import { RoomManageComponent } from './components/admin/room-manage/room-manage.component';
import { PromotionManageComponent } from './components/admin/promotion-manage/promotion-manage.component';
import { UserManageComponent } from './components/admin/user-manage/user-manage.component';
import { BookingManageComponent } from './components/admin/booking-manage/booking-manage.component';
import { ProfileComponent } from './components/profile/profile.component';

const routes: Routes = [
  { path: '', component: HomepageComponent }, // public homepage
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'hotels', component: HotelsComponent },
  { path: 'hotels/:id', component: HotelDetailComponent },
  { path: 'booking/:roomId', component: BookingFormComponent, canActivate: [AuthGuard] },
  { path: 'my-bookings', component: BookingHistoryComponent, canActivate: [AuthGuard] },
  { path: 'user-dashboard', component: UserDashboardComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'admin', component: DashboardComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/hotels', component: HotelManageComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/rooms', component: RoomManageComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/promotions', component: PromotionManageComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/users', component: UserManageComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'admin/bookings', component: BookingManageComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }