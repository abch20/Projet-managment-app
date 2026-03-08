import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: "app-sidebar",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="sidebar">
      <div class="sidebar-header">
        <h2>Tender Management</h2>
      </div>
      <nav class="sidebar-nav">
        <ul>
          <li *ngFor="let item of menuItems">
            <a [routerLink]="item.route" routerLinkActive="active">
              <i [class]="item.icon"></i>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  `,
  styles: [
    `
      .sidebar {
        width: 250px;
        background-color: #2c3e50;
        color: white;
        display: flex;
        flex-direction: column;
      }

      .sidebar-header {
        padding: 20px;
        border-bottom: 1px solid #34495e;
      }

      .sidebar-header h2 {
        margin: 0;
        font-size: 18px;
      }

      .sidebar-nav ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .sidebar-nav li a {
        display: flex;
        align-items: center;
        padding: 15px 20px;
        color: #bdc3c7;
        text-decoration: none;
        transition: all 0.3s;
      }

      .sidebar-nav li a:hover,
      .sidebar-nav li a.active {
        background-color: #34495e;
        color: white;
      }

      .sidebar-nav li a i {
        margin-right: 10px;
        width: 20px;
        text-align: center;
      }
    `,
  ],
})
export class SidebarComponent {
  menuItems: MenuItem[] = [
    {
      label: "Tableau de Bord",
      icon: "fas fa-tachometer-alt",
      route: "/dashboard",
    },
    {
      label: "Appels d'Offres",
      icon: "fas fa-file-contract",
      route: "/tenders",
    },
    { label: "Projets", icon: "fas fa-project-diagram", route: "/projects" },
    { label: "Soumissions", icon: "fas fa-hand-paper", route: "/bids" },
    { label: "Ressources", icon: "fas fa-users", route: "/resources" },
    { label: "Paramétrages", icon: "fas fa-cog", route: "/settings" },
  ];
}
