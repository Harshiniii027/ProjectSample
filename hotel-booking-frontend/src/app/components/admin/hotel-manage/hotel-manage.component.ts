import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { HotelService } from '../../../core/services/hotel.service';
import { Hotel } from 'src/app/shared/models/model';

@Component({
  selector: 'app-hotel-manage',
  templateUrl: './hotel-manage.component.html',
  styleUrls: ['./hotel-manage.component.css']
})
export class HotelManageComponent implements OnInit {
  hotels: Hotel[] = [];
  showForm = false;
  editingId: number | null = null;
  hotelForm = this.fb.group({
    name: ['', Validators.required],
    location: ['', Validators.required],
    description: [''],
    amenities: [''],
    averageRating: [0]
  });

  constructor(
    private hotelService: HotelService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.hotelService.getAll().subscribe(data => this.hotels = data);
  }

  save(): void {
    if (this.editingId) {
      this.hotelService.update(this.editingId, this.hotelForm.value).subscribe(() => {
        this.load();
        this.resetForm();
      });
    } else {
      this.hotelService.create(this.hotelForm.value).subscribe(() => {
        this.load();
        this.resetForm();
      });
    }
  }

  edit(hotel: Hotel): void {
    this.editingId = hotel.id;
    this.hotelForm.patchValue(hotel);
    this.showForm = true;
  }

  delete(id: number): void {
    if (confirm('Delete hotel?')) {
      this.hotelService.delete(id).subscribe(() => this.load());
    }
  }

  resetForm(): void {
    this.hotelForm.reset();
    this.editingId = null;
    this.showForm = false;
  }
}