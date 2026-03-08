import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../../core/services/auth.service";

@Component({
  selector: "app-topbar",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="topbar">
      <div class="topbar-left">
        <button class="menu-toggle" (click)="toggleSidebar()">
          <i class="fas fa-bars"></i>
        </button>
      </div>
      <div class="topbar-right">
        <div class="user-menu">
          <span class="user-name">{{
            currentUser?.name || "Utilisateur"
          }}</span>
          <button class="logout-btn" (click)="logout()">
            <i class="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .topbar {
        height: 60px;
        background-color: white;
        border-bottom: 1px solid #e0e0e0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 20px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .menu-toggle {
        background: none;
        border: none;
        font-size: 18px;
        cursor: pointer;
        color: #666;
      }

      .user-menu {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .user-name {
        font-weight: 500;
        color: #333;
      }

      .logout-btn {
        background: none;
        border: none;
        color: #666;
        cursor: pointer;
        padding: 5px;
      }

      .logout-btn:hover {
        color: #d32f2f;
      }
    `,
  ],
})
export class TopbarComponent {
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Get current user
  }

  toggleSidebar(): void {
    // Toggle sidebar visibility
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(["/auth/login"]);
  }
}
