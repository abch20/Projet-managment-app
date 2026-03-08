import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";

interface TimelineStep {
  label: string;
  completed: boolean;
  active: boolean;
}

@Component({
  selector: "app-timeline",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="timeline">
      <div
        class="timeline-step"
        *ngFor="let step of steps; let i = index; let last = last"
      >
        <div
          class="step-circle"
          [ngClass]="{ completed: step.completed, active: step.active }"
        >
          <span *ngIf="step.completed">✓</span>
          <span *ngIf="!step.completed && step.active">{{ i + 1 }}</span>
        </div>
        <div class="step-label">{{ step.label }}</div>
        <div class="step-line" *ngIf="!last"></div>
      </div>
    </div>
  `,
  styles: [
    `
      .timeline {
        display: flex;
        align-items: center;
        padding: 20px;
      }

      .timeline-step {
        display: flex;
        flex-direction: column;
        align-items: center;
        position: relative;
      }

      .step-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #e0e0e0;
        color: white;
        font-weight: bold;
        margin-bottom: 8px;
      }

      .step-circle.completed {
        background-color: #4caf50;
      }

      .step-circle.active {
        background-color: #2196f3;
      }

      .step-label {
        font-size: 12px;
        text-align: center;
        max-width: 80px;
      }

      .step-line {
        position: absolute;
        top: 20px;
        left: 40px;
        width: 100px;
        height: 2px;
        background-color: #e0e0e0;
      }

      .step-circle.completed + .step-line {
        background-color: #4caf50;
      }
    `,
  ],
})
export class TimelineComponent {
  @Input() steps: TimelineStep[] = [];
}
