import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, OnDestroy {
  userEmail: string = '';
  userRole: string = '';
  userName: string = '';
  isLoading = true;
  private subscription: Subscription | null = null;

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    // Subscribe to real-time user changes
    this.subscription = this.auth.currentUser$.subscribe(user => {
      if (user) {
        this.userEmail = user.email;
        this.userRole = user.role;
        this.userName = user.fullName;
        this.isLoading = false;
        console.log('Profile loaded from observable:', {
          name: this.userName,
          email: this.userEmail,
          role: this.userRole
        });
      } else {
        // Fallback to direct methods if observable hasn't emitted yet
        this.loadUserProfile();
      }
    });
  }

  loadUserProfile(): void {
    // Get user info directly from AuthService
    this.userEmail = this.auth.getUserEmail() || 'Not available';
    this.userRole = this.auth.getUserRole() || 'Not available';
    this.userName = this.auth.getUserName() || 'Not available';
    this.isLoading = false;
    
    // Debug log to check values
    console.log('Profile loaded from localStorage:', {
      name: this.userName,
      email: this.userEmail,
      role: this.userRole
    });
  }

  ngOnDestroy(): void {
    // Clean up subscription to prevent memory leaks
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}