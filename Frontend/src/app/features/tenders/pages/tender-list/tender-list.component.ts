import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { StatusBadgeComponent } from "../../../shared/components/status-badge/status-badge.component";
import { Tender, TenderStatusCode } from "../../../shared/models/tender.model";
import { CurrencyDzPipe } from "../../../shared/pipes/currency-dz.pipe";

@Component({
  selector: "app-tender-list",
  standalone: true,
  imports: [CommonModule, RouterModule, StatusBadgeComponent, CurrencyDzPipe],
  template: `
    <div class="tender-list">
      <div class="header">
        <h2>Appels d'Offres</h2>
        <button class="btn-primary" routerLink="/tenders/new">
          Nouveau AO
        </button>
      </div>

      <div class="table-container">
        <table class="tender-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Statut</th>
              <th>Date d'ouverture</th>
              <th>Date de clôture</th>
              <th>Budget</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              *ngFor="let tender of tenders"
              [routerLink]="['/tenders', tender.id]"
            >
              <td>{{ tender.title }}</td>
              <td>
                <app-status-badge [status]="tender.status"></app-status-badge>
              </td>
              <td>{{ tender.openingDate | date: "short" }}</td>
              <td>{{ tender.closingDate | date: "short" }}</td>
              <td>
                {{ tender.budget.amount | currencyDz: tender.budget.currency }}
              </td>
              <td>
                <button
                  class="btn-secondary"
                  (click)="editTender(tender.id); $event.stopPropagation()"
                >
                  Modifier
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [
    `
      .tender-list {
        padding: 20px;
      }

      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
      }

      .btn-primary {
        background-color: #2196f3;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 4px;
        cursor: pointer;
      }

      .btn-secondary {
        background-color: #f5f5f5;
        color: #333;
        border: 1px solid #ddd;
        padding: 5px 10px;
        border-radius: 4px;
        cursor: pointer;
      }

      .table-container {
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        overflow: hidden;
      }

      .tender-table {
        width: 100%;
        border-collapse: collapse;
      }

      .tender-table th,
      .tender-table td {
        padding: 12px;
        text-align: left;
        border-bottom: 1px solid #eee;
      }

      .tender-table th {
        background-color: #f5f5f5;
        font-weight: 600;
      }

      .tender-table tr:hover {
        background-color: #f9f9f9;
        cursor: pointer;
      }
    `,
  ],
})
export class TenderListComponent implements OnInit {
  tenders: Tender[] = [];

  constructor() {}

  ngOnInit(): void {
    // Load tenders
    this.loadTenders();
  }

  loadTenders(): void {
    // Mock data
    this.tenders = [
      {
        id: 1,
        title: "Construction de bâtiment administratif",
        description: "Construction d'un bâtiment de 5 étages",
        status: TenderStatusCode.Published,
        openingDate: new Date("2024-01-15"),
        closingDate: new Date("2024-02-15"),
        budget: { amount: 50000000, currency: "DZD" },
        requirements: "Expérience de 5 ans minimum",
        createdAt: new Date("2024-01-01"),
      },
    ];
  }

  editTender(id: number): void {
    // Navigate to edit
  }
}
