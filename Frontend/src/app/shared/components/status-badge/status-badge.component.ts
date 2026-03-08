import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { TenderStatusCode } from "../../shared/models/tender.model";
import { StatusLabelPipe } from "../../shared/pipes/status-label.pipe";

@Component({
  selector: "app-status-badge",
  standalone: true,
  imports: [CommonModule, StatusLabelPipe],
  template: `
    <span class="status-badge" [ngClass]="getStatusClass()">
      {{ status | statusLabel }}
    </span>
  `,
  styles: [
    `
      .status-badge {
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
      }

      .status-draft {
        background-color: #e3f2fd;
        color: #1976d2;
      }
      .status-published {
        background-color: #f3e5f5;
        color: #7b1fa2;
      }
      .status-open {
        background-color: #e8f5e8;
        color: #388e3c;
      }
      .status-closed {
        background-color: #fff3e0;
        color: #f57c00;
      }
      .status-awarded {
        background-color: #e8f5e8;
        color: #2e7d32;
      }
      .status-cancelled {
        background-color: #ffebee;
        color: #d32f2f;
      }
    `,
  ],
})
export class StatusBadgeComponent {
  @Input() status!: TenderStatusCode;

  getStatusClass(): string {
    return `status-${this.status.toLowerCase()}`;
  }
}
