import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="login-container">
      <h2>Login</h2>
    </div>
  `,
})
export class LoginComponent {}
