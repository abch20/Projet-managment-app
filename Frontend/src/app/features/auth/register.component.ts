import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="card">
        <!-- Left: Form -->
        <div class="form-side">
          <div class="form-inner">
            <h1 class="title">Sign Up</h1>
            <p class="subtitle">Create your account to get started.</p>

            <div class="input-group">
              <label>Email</label>
              <input
                type="email"
                [(ngModel)]="email"
                placeholder="Enter your email"
              />
            </div>

            <div class="input-group">
              <label>Password</label>
              <input
                type="password"
                [(ngModel)]="password"
                placeholder="Password"
              />
            </div>

            <div class="row-between">
              <label class="checkbox-label">
                <input type="checkbox" [(ngModel)]="rememberMe" />
                <span>Remember me</span>
              </label>
              <a routerLink="/auth/forgot-password" class="forgot-link"
                >Forgot password?</a
              >
            </div>

            <button class="btn-register" (click)="onRegister()">Sign Up</button>

            <p class="switch-text">
              Already have an account?
              <a routerLink="/auth/login" class="link">Sign In</a>
            </p>
          </div>
        </div>

        <!-- Right: Decorative -->
        <div class="deco-side">
          <div class="blob blob-1"></div>
          <div class="blob blob-2"></div>
          <div class="blob blob-3"></div>
          <div class="deco-text">
            <h2>Tender Management</h2>
            <p>Manage your projects efficiently</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      @import url("https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap");

      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      .page-wrapper {
        font-family: "Nunito", sans-serif;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f0f2f8;
      }

      .card {
        display: flex;
        width: 820px;
        min-height: 480px;
        border-radius: 24px;
        overflow: hidden;
        box-shadow: 0 20px 60px rgba(100, 80, 200, 0.18);
        background: white;
      }

      /* ── Form Side ── */
      .form-side {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 48px 40px;
        background: #fff;
      }

      .form-inner {
        width: 100%;
        max-width: 320px;
      }

      .title {
        font-size: 28px;
        font-weight: 800;
        color: #1a1a2e;
        margin-bottom: 6px;
      }

      .subtitle {
        font-size: 13px;
        color: #8a8fa8;
        margin-bottom: 28px;
      }

      .input-group {
        margin-bottom: 16px;
      }

      .input-group label {
        display: block;
        font-size: 12px;
        font-weight: 700;
        color: #555;
        margin-bottom: 6px;
        letter-spacing: 0.4px;
      }

      .input-group input {
        width: 100%;
        border: none;
        border-bottom: 1.5px solid #dde0ef;
        padding: 8px 0;
        font-size: 14px;
        font-family: "Nunito", sans-serif;
        color: #1a1a2e;
        outline: none;
        background: transparent;
        transition: border-color 0.2s;
      }

      .input-group input:focus {
        border-bottom-color: #7c5cbf;
      }

      .input-group input::placeholder {
        color: #bbb;
      }

      .row-between {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 16px 0 24px;
      }

      .checkbox-label {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: #666;
        cursor: pointer;
      }

      .checkbox-label input[type="checkbox"] {
        accent-color: #7c5cbf;
      }

      .forgot-link {
        font-size: 12px;
        color: #7c5cbf;
        text-decoration: none;
        font-weight: 600;
      }

      .btn-register {
        width: 100%;
        padding: 13px;
        border: none;
        border-radius: 50px;
        background: linear-gradient(135deg, #7c5cbf, #a78bfa);
        color: white;
        font-size: 15px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
        letter-spacing: 0.3px;
        box-shadow: 0 6px 20px rgba(124, 92, 191, 0.35);
        transition:
          transform 0.15s,
          box-shadow 0.15s;
      }

      .btn-register:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 28px rgba(124, 92, 191, 0.45);
      }

      .btn-register:active {
        transform: translateY(0);
      }

      .switch-text {
        text-align: center;
        font-size: 13px;
        color: #888;
        margin-top: 20px;
      }

      .link {
        color: #7c5cbf;
        font-weight: 700;
        text-decoration: none;
      }

      /* ── Deco Side ── */
      .deco-side {
        width: 340px;
        background: linear-gradient(145deg, #6c63ff, #a78bfa, #60a5fa);
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .blob {
        position: absolute;
        border-radius: 50%;
        opacity: 0.25;
        filter: blur(2px);
      }

      .blob-1 {
        width: 220px;
        height: 220px;
        background: rgba(255, 255, 255, 0.5);
        top: -60px;
        right: -60px;
        animation: float 6s ease-in-out infinite;
      }

      .blob-2 {
        width: 160px;
        height: 160px;
        background: rgba(255, 180, 255, 0.6);
        bottom: 40px;
        left: -40px;
        animation: float 8s ease-in-out infinite reverse;
      }

      .blob-3 {
        width: 100px;
        height: 100px;
        background: rgba(150, 220, 255, 0.5);
        bottom: 160px;
        right: 30px;
        animation: float 5s ease-in-out infinite 1s;
      }

      @keyframes float {
        0%,
        100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-18px);
        }
      }

      .deco-text {
        position: relative;
        z-index: 2;
        text-align: center;
        color: white;
        padding: 20px;
      }

      .deco-text h2 {
        font-size: 22px;
        font-weight: 800;
        margin-bottom: 8px;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
      }

      .deco-text p {
        font-size: 13px;
        opacity: 0.85;
      }

      @media (max-width: 700px) {
        .card {
          flex-direction: column;
          width: 95vw;
        }
        .deco-side {
          width: 100%;
          height: 160px;
        }
      }
    `,
  ],
})
export class RegisterComponent {
  email = "";
  password = "";
  rememberMe = false;

  onRegister(): void {
    console.log("Register:", this.email, this.password);
  }
}
