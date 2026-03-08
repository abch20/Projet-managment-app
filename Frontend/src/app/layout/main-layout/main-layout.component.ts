import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { SidebarComponent } from "../sidebar/sidebar.component";
import { TopbarComponent } from "../topbar/topbar.component";

@Component({
  selector: "app-main-layout",
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, TopbarComponent],
  template: `
    <div class="main-layout">
      <app-sidebar></app-sidebar>
      <div class="main-content">
        <app-topbar></app-topbar>
        <div class="content">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .main-layout {
        display: flex;
        height: 100vh;
      }

      .main-content {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .content {
        flex: 1;
        padding: 20px;
        overflow-y: auto;
      }
    `,
  ],
})
export class MainLayoutComponent {}
