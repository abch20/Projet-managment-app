import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-forgot-password",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="card">
        <!-- Left: Form -->
        <div class="form-side">
          <div class="form-inner">
            <div class="icon-wrap">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>

            <h1 class="title">Forgot Password?</h1>
            <p class="subtitle">
              No worries! Enter your email and we'll send you a reset link.
            </p>

            <ng-container *ngIf="!submitted">
              <div class="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  [(ngModel)]="email"
                  placeholder="Enter your email"
                  [class.error]="showError"
                />
                <span class="error-msg" *ngIf="showError"
                  >Please enter a valid email.</span
                >
              </div>

              <button class="btn-submit" (click)="onSubmit()">
                Send Reset Link
              </button>
            </ng-container>

            <ng-container *ngIf="submitted">
              <div class="success-box">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <p>
                  Reset link sent to <strong>{{ email }}</strong>
                </p>
                <span>Check your inbox and follow the instructions.</span>
              </div>
            </ng-container>

            <div class="bottom-links">
              <a routerLink="/auth/login" class="back-link">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                >
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                Back to Sign In
              </a>
              <a routerLink="/auth/register" class="link">Create account</a>
            </div>
          </div>
        </div>

        <!-- Right: Decorative -->
        <div class="deco-side">
          <div class="blob blob-1"></div>
          <div class="blob blob-2"></div>
          <div class="blob blob-3"></div>
          <div class="deco-text">
            <div class="lock-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <h2>Account Recovery</h2>
            <p>We'll help you get back in safely</p>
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

      .icon-wrap {
        width: 56px;
        height: 56px;
        background: linear-gradient(135deg, #ede9ff, #ddd6fe);
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 20px;
      }

      .icon-wrap svg {
        width: 26px;
        height: 26px;
        color: #7c5cbf;
      }

      .title {
        font-size: 26px;
        font-weight: 800;
        color: #1a1a2e;
        margin-bottom: 8px;
      }

      .subtitle {
        font-size: 13px;
        color: #8a8fa8;
        margin-bottom: 28px;
        line-height: 1.6;
      }

      .input-group {
        margin-bottom: 20px;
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
      .input-group input.error {
        border-bottom-color: #ef4444;
      }
      .input-group input::placeholder {
        color: #bbb;
      }

      .error-msg {
        font-size: 11px;
        color: #ef4444;
        margin-top: 4px;
        display: block;
      }

      .btn-submit {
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

      .btn-submit:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 28px rgba(124, 92, 191, 0.45);
      }

      .btn-submit:active {
        transform: translateY(0);
      }

      /* Success box */
      .success-box {
        background: linear-gradient(135deg, #f0fdf4, #dcfce7);
        border: 1px solid #bbf7d0;
        border-radius: 14px;
        padding: 20px;
        text-align: center;
        margin-bottom: 8px;
      }

      .success-box svg {
        width: 32px;
        height: 32px;
        color: #16a34a;
        margin-bottom: 10px;
      }

      .success-box p {
        font-size: 14px;
        font-weight: 700;
        color: #15803d;
        margin-bottom: 4px;
      }

      .success-box span {
        font-size: 12px;
        color: #16a34a;
      }

      /* Bottom links */
      .bottom-links {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 24px;
      }

      .back-link {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: #555;
        text-decoration: none;
        font-weight: 600;
        transition: color 0.2s;
      }

      .back-link:hover {
        color: #7c5cbf;
      }

      .back-link svg {
        width: 15px;
        height: 15px;
      }

      .link {
        font-size: 13px;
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

      .lock-icon {
        width: 64px;
        height: 64px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 16px;
        backdrop-filter: blur(4px);
      }

      .lock-icon svg {
        width: 32px;
        height: 32px;
        color: white;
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
          height: 180px;
        }
      }
    `,
  ],
})
export class ForgotPasswordComponent {
  email = "";
  submitted = false;
  showError = false;

  onSubmit(): void {
    if (!this.email || !this.email.includes("@")) {
      this.showError = true;
      return;
    }
    this.showError = false;
    this.submitted = true;
    console.log("Reset link sent to:", this.email);
  }
}
