import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard">
      <h1>Tableau de Bord</h1>
      <div class="dashboard-grid">
        <div class="widget">
          <h3>Total Appels d'Offres</h3>
          <div class="stat">42</div>
        </div>
        <div class="widget">
          <h3>Projets Actifs</h3>
          <div class="stat">15</div>
        </div>
        <div class="widget">
          <h3>Soumissions Reçues</h3>
          <div class="stat">28</div>
        </div>
        <div class="widget">
          <h3>Budget Total</h3>
          <div class="stat">2.5M DZD</div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .dashboard {
        padding: 20px;
      }

      .dashboard-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 20px;
      }

      .widget {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .widget h3 {
        margin: 0 0 10px 0;
        color: #666;
      }

      .stat {
        font-size: 2em;
        font-weight: bold;
        color: #2196f3;
      }
    `,
  ],
})
export class DashboardComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    // Load dashboard data
  }
}
