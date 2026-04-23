import { Component, OnInit } from '@angular/core';
import { HotelService } from '../../../core/services/hotel.service';
import { BookingService } from '../../../core/services/booking.service';
import { UserService } from '../../../core/services/user.service';
import { RoomService } from '../../../core/services/room.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalHotels = 0;
  totalRooms = 0;
  totalUsers = 0;
  totalBookings = 0;

  constructor(
    private hotelService: HotelService,
    private roomService: RoomService,
    private userService: UserService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.hotelService.getAll().subscribe(data => this.totalHotels = data.length);
    // Sum rooms per hotel (or use a dedicated endpoint)
    this.hotelService.getAll().subscribe(hotels => {
      let count = 0;
      let completed = 0;
      hotels.forEach(hotel => {
        this.roomService.getByHotel(hotel.id).subscribe(rooms => {
          count += rooms.length;
          completed++;
          if (completed === hotels.length) this.totalRooms = count;
        });
      });
    });
    this.userService.getAll().subscribe(data => this.totalUsers = data.length);
    this.bookingService.getAllBookings().subscribe(data => this.totalBookings = data.length);
  }
}