import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { User } from 'src/app/shared/models/model';

@Component({
  selector: 'app-user-manage',
  templateUrl: './user-manage.component.html',
  styleUrls: ['./user-manage.component.css']
})
export class UserManageComponent implements OnInit {
  users: User[] = [];
  showForm = false;
  editingId: number | null = null;
  userForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.minLength(6)],
    role: ['Customer', Validators.required]
  });

  constructor(
    private userService: UserService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.load();
  }

  openForm(): void {
  this.showForm = true;
}

  load(): void {
    this.userService.getAll().subscribe(data => this.users = data);
  }

  save(): void {
    if (this.editingId) {
      const updateData: any = { ...this.userForm.value };
      if (!updateData.password) delete updateData.password;
      this.userService.update(this.editingId, updateData).subscribe(() => {
        this.load();
        this.resetForm();
      });
    } else {
      if (!this.userForm.value.password) {
        alert('Password required for new user');
        return;
      }
      this.userService.create(this.userForm.value).subscribe(() => {
        this.load();
        this.resetForm();
      });
    }
  }

  edit(user: User): void {
    this.editingId = user.id;
    this.userForm.patchValue(user);
    this.userForm.get('password')?.reset();
    this.showForm = true;
  }

  delete(id: number): void {
    if (confirm('Delete user?')) {
      this.userService.delete(id).subscribe(() => this.load());
    }
  }

  resetForm(): void {
    this.userForm.reset({ role: 'Customer' });
    this.editingId = null;
    this.showForm = false;
  }
}