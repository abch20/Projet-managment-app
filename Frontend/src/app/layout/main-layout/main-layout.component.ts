import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";

interface NavItem {
  label: string;
  icon: string;
  route?: string;
  children?: { label: string; route: string }[];
  expanded?: boolean;
}

interface Tender {
  id: string;
  objet: string;
  categorie: string;
  tiers: string;
  dateDebut: string;
  dateFin: string;
  dateLivraison: string;
  statut: string;
  statutColor: string;
}

@Component({
  selector: "app-main-layout",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="app-shell">
      <!-- ── Sidebar ── -->
      <aside class="sidebar" [class.collapsed]="sidebarCollapsed">
        <div class="sidebar-header">
          <div class="logo" *ngIf="!sidebarCollapsed">
            <span class="logo-icon">TM</span>
            <span class="logo-text">TenderPro</span>
          </div>
          <div class="logo logo-mini" *ngIf="sidebarCollapsed">
            <span class="logo-icon">TM</span>
          </div>
          <button
            class="collapse-btn"
            (click)="sidebarCollapsed = !sidebarCollapsed"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        <nav class="sidebar-nav">
          <div class="nav-section" *ngFor="let group of navGroups">
            <span class="nav-section-label" *ngIf="!sidebarCollapsed">{{
              group.label
            }}</span>
            <a
              *ngFor="let item of group.items"
              class="nav-item"
              [class.active]="activeNav === item.label"
              (click)="setActive(item)"
              [title]="sidebarCollapsed ? item.label : ''"
            >
              <span class="nav-icon" [innerHTML]="item.icon"></span>
              <span class="nav-label" *ngIf="!sidebarCollapsed">{{
                item.label
              }}</span>
              <span class="nav-badge" *ngIf="item.badge && !sidebarCollapsed">{{
                item.badge
              }}</span>
            </a>
          </div>
        </nav>

        <div class="sidebar-footer" *ngIf="!sidebarCollapsed">
          <div class="user-card">
            <div class="user-avatar">AH</div>
            <div class="user-info">
              <span class="user-name">Ahmed H.</span>
              <span class="user-role">Administrateur</span>
            </div>
          </div>
        </div>
      </aside>

      <!-- ── Main ── -->
      <div class="main-wrap">
        <!-- Top Bar -->
        <header class="topbar">
          <div class="breadcrumb">
            <span class="bc-root">RAISON SOCIALE DE LA SOCIÉTÉ</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span class="bc-item">Accueil</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span class="bc-current">Liste des appels d'offres</span>
          </div>
          <div class="topbar-actions">
            <button class="btn-import">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              Import
            </button>
            <button class="btn-new" (click)="goToNewTender()">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Nouvel appel d'offres
            </button>
          </div>
        </header>

        <!-- Content -->
        <main class="content">
          <!-- Filters bar -->
          <div class="filters-bar">
            <div class="view-toggles">
              <button class="view-btn active">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
              </button>
              <button class="view-btn">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
              </button>
            </div>
            <div class="search-wrap">
              <svg
                class="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                class="search-input"
                type="text"
                [(ngModel)]="searchQuery"
                placeholder="Tapez ce que vous voulez rechercher..."
              />
            </div>
            <div class="filter-chip">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
              Filtrer par
              <select [(ngModel)]="filterType">
                <option value="">Type*</option>
                <option value="national">National</option>
                <option value="international">International</option>
              </select>
            </div>
          </div>

          <!-- Table header filters -->
          <div class="table-filters">
            <div class="result-count">
              <span class="count-num">{{ filteredTenders.length }}</span>
              <span class="count-label"
                >Appel{{ filteredTenders.length > 1 ? "s" : "" }} d'offre{{
                  filteredTenders.length > 1 ? "s" : ""
                }}</span
              >
            </div>
            <input
              class="filter-input"
              type="text"
              [(ngModel)]="searchDesignation"
              placeholder="Recherche sur la désignation"
            />
            <select class="filter-select" [(ngModel)]="filterUser">
              <option value="">Utilisateur</option>
              <option value="user1">Ahmed H.</option>
              <option value="user2">Sara M.</option>
            </select>
            <input
              class="filter-date"
              type="datetime-local"
              [(ngModel)]="filterDateStart"
            />
            <input
              class="filter-date"
              type="datetime-local"
              [(ngModel)]="filterDateEnd"
            />
            <input
              class="filter-input sm"
              type="text"
              [(ngModel)]="searchProject"
              placeholder="Rechercher un projet..."
            />
          </div>

          <!-- Table -->
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="th-check"><input type="checkbox" /></th>
                  <th>ID</th>
                  <th>OBJET</th>
                  <th>CATÉGORIE</th>
                  <th>TIERS</th>
                  <th>DATE DE DÉBUT</th>
                  <th>DATE DE FIN</th>
                  <th>DATE DE LIVRAISON</th>
                  <th>STATUT</th>
                  <th>CDCF</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let tender of filteredTenders" class="table-row">
                  <td><input type="checkbox" /></td>
                  <td class="td-id">{{ tender.id }}</td>
                  <td class="td-objet">{{ tender.objet }}</td>
                  <td>{{ tender.categorie }}</td>
                  <td>{{ tender.tiers }}</td>
                  <td>{{ tender.dateDebut }}</td>
                  <td>{{ tender.dateFin }}</td>
                  <td>{{ tender.dateLivraison }}</td>
                  <td>
                    <span
                      class="status-badge"
                      [style.color]="tender.statutColor"
                      >{{ tender.statut }}</span
                    >
                  </td>
                  <td></td>
                  <td>
                    <button class="row-menu-btn">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="5" r="1.5" />
                        <circle cx="12" cy="12" r="1.5" />
                        <circle cx="12" cy="19" r="1.5" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr *ngIf="filteredTenders.length === 0">
                  <td colspan="11" class="empty-state">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    Aucun appel d'offres trouvé
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [
    `
      @import url("https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap");

      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      :host {
        font-family: "Nunito", sans-serif;
        display: block;
        height: 100vh;
      }

      .app-shell {
        display: flex;
        height: 100vh;
        background: #f4f6fb;
        overflow: hidden;
      }

      /* ══════════════════════════════
       SIDEBAR
    ══════════════════════════════ */
      .sidebar {
        width: 280px;
        min-width: 280px;
        background: linear-gradient(
          180deg,
          #1a2744 0%,
          #1e3a5f 60%,
          #163048 100%
        );
        display: flex;
        flex-direction: column;
        transition:
          width 0.25s ease,
          min-width 0.25s ease;
        overflow: hidden;
        z-index: 10;
        box-shadow: 4px 0 20px rgba(0, 0, 0, 0.15);
      }

      .sidebar.collapsed {
        width: 70px;
        min-width: 70px;
      }

      .sidebar-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20px 14px 16px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      }

      .logo {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .logo-icon {
        width: 34px;
        height: 34px;
        background: linear-gradient(135deg, #7c5cbf, #a78bfa);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-weight: 800;
        color: white;
        letter-spacing: 0.5px;
        flex-shrink: 0;
      }

      .logo-text {
        font-size: 15px;
        font-weight: 800;
        color: white;
        letter-spacing: 0.3px;
        white-space: nowrap;
      }

      .collapse-btn {
        background: rgba(255, 255, 255, 0.08);
        border: none;
        border-radius: 8px;
        padding: 6px;
        cursor: pointer;
        color: rgba(255, 255, 255, 0.6);
        display: flex;
        align-items: center;
        transition: background 0.2s;
        flex-shrink: 0;
      }

      .collapse-btn:hover {
        background: rgba(255, 255, 255, 0.15);
        color: white;
      }
      .collapse-btn svg {
        width: 16px;
        height: 16px;
      }

      /* Nav */
      .sidebar-nav {
        flex: 1;
        overflow-y: auto;
        padding: 12px 10px;
        scrollbar-width: none;
      }

      .sidebar-nav::-webkit-scrollbar {
        display: none;
      }

      .nav-section {
        margin-bottom: 8px;
      }

      .nav-section-label {
        font-size: 10px;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.3);
        letter-spacing: 1.2px;
        text-transform: uppercase;
        padding: 8px 8px 4px;
        display: block;
        white-space: nowrap;
      }

      .nav-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 10px;
        border-radius: 10px;
        cursor: pointer;
        color: rgba(255, 255, 255, 0.6);
        font-size: 13px;
        font-weight: 600;
        transition: all 0.18s;
        white-space: nowrap;
        text-decoration: none;
        position: relative;
      }

      .nav-item:hover {
        background: rgba(255, 255, 255, 0.08);
        color: white;
      }

      .nav-item.active {
        background: linear-gradient(
          135deg,
          rgba(124, 92, 191, 0.35),
          rgba(167, 139, 250, 0.2)
        );
        color: white;
        border-left: 3px solid #a78bfa;
      }

      .nav-icon {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
      }
      .nav-icon svg {
        width: 16px;
        height: 16px;
      }

      .nav-label {
        flex: 1;
      }

      .nav-badge {
        background: #a78bfa;
        color: white;
        font-size: 10px;
        font-weight: 700;
        padding: 2px 6px;
        border-radius: 10px;
        min-width: 18px;
        text-align: center;
      }

      /* Sidebar footer */
      .sidebar-footer {
        padding: 12px 10px;
        border-top: 1px solid rgba(255, 255, 255, 0.07);
      }

      .user-card {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.06);
      }

      .user-avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: linear-gradient(135deg, #7c5cbf, #a78bfa);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-weight: 800;
        color: white;
        flex-shrink: 0;
      }

      .user-name {
        display: block;
        font-size: 12px;
        font-weight: 700;
        color: white;
      }

      .user-role {
        display: block;
        font-size: 10px;
        color: rgba(255, 255, 255, 0.4);
      }

      /* ══════════════════════════════
       MAIN WRAP
    ══════════════════════════════ */
      .main-wrap {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      /* Topbar */
      .topbar {
        background: white;
        border-bottom: 1px solid #e8ecf4;
        padding: 14px 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.04);
      }

      .breadcrumb {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        flex-wrap: wrap;
      }

      .breadcrumb svg {
        width: 14px;
        height: 14px;
        color: #bbb;
      }

      .bc-root {
        font-weight: 700;
        color: #1a2744;
      }
      .bc-item {
        color: #666;
      }
      .bc-current {
        color: #666;
      }

      .topbar-actions {
        display: flex;
        gap: 10px;
      }

      .btn-import {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 9px 18px;
        border: 2px solid #1a2744;
        border-radius: 50px;
        background: white;
        color: #1a2744;
        font-size: 13px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
        transition: all 0.18s;
      }

      .btn-import svg {
        width: 14px;
        height: 14px;
      }
      .btn-import:hover {
        background: #1a2744;
        color: white;
      }

      .btn-new {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 9px 18px;
        border: none;
        border-radius: 50px;
        background: linear-gradient(135deg, #1a2744, #2d4a7a);
        color: white;
        font-size: 13px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(26, 39, 68, 0.25);
        transition: all 0.18s;
      }

      .btn-new svg {
        width: 14px;
        height: 14px;
      }
      .btn-new:hover {
        transform: translateY(-1px);
        box-shadow: 0 6px 18px rgba(26, 39, 68, 0.3);
      }

      /* Content */
      .content {
        flex: 1;
        padding: 24px 28px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      /* Filters bar */
      .filters-bar {
        display: flex;
        align-items: center;
        gap: 12px;
        background: white;
        border-radius: 14px;
        padding: 12px 16px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
      }

      .view-toggles {
        display: flex;
        gap: 4px;
      }

      .view-btn {
        width: 34px;
        height: 34px;
        border: 1px solid #e8ecf4;
        border-radius: 8px;
        background: white;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #999;
        transition: all 0.18s;
      }

      .view-btn svg {
        width: 15px;
        height: 15px;
      }
      .view-btn.active {
        background: #1a2744;
        color: white;
        border-color: #1a2744;
      }
      .view-btn:hover:not(.active) {
        border-color: #a78bfa;
        color: #7c5cbf;
      }

      .search-wrap {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 8px;
        background: #f4f6fb;
        border-radius: 10px;
        padding: 8px 14px;
      }

      .search-icon {
        width: 15px;
        height: 15px;
        color: #aaa;
        flex-shrink: 0;
      }

      .search-input {
        border: none;
        background: transparent;
        font-family: "Nunito", sans-serif;
        font-size: 13px;
        color: #333;
        outline: none;
        width: 100%;
      }

      .search-input::placeholder {
        color: #bbb;
      }

      .filter-chip {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 600;
        color: #666;
        border: 1px solid #e8ecf4;
        border-radius: 10px;
        padding: 6px 12px;
        white-space: nowrap;
      }

      .filter-chip svg {
        width: 13px;
        height: 13px;
      }

      .filter-chip select {
        border: none;
        background: transparent;
        font-family: "Nunito", sans-serif;
        font-size: 12px;
        font-weight: 600;
        color: #333;
        outline: none;
        cursor: pointer;
      }

      /* Table filters */
      .table-filters {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }

      .result-count {
        display: flex;
        align-items: baseline;
        gap: 5px;
        margin-right: 4px;
      }

      .count-num {
        font-size: 22px;
        font-weight: 800;
        color: #1a2744;
      }

      .count-label {
        font-size: 13px;
        font-weight: 600;
        color: #666;
      }

      .filter-input {
        border: 1px solid #e8ecf4;
        border-radius: 10px;
        padding: 8px 14px;
        font-family: "Nunito", sans-serif;
        font-size: 12px;
        color: #333;
        outline: none;
        background: white;
        transition: border-color 0.2s;
      }

      .filter-input:focus {
        border-color: #a78bfa;
      }
      .filter-input.sm {
        width: 160px;
      }

      .filter-select {
        border: 1px solid #e8ecf4;
        border-radius: 10px;
        padding: 8px 14px;
        font-family: "Nunito", sans-serif;
        font-size: 12px;
        color: #333;
        outline: none;
        background: white;
        cursor: pointer;
      }

      .filter-date {
        border: 1px solid #e8ecf4;
        border-radius: 10px;
        padding: 7px 10px;
        font-family: "Nunito", sans-serif;
        font-size: 11px;
        color: #555;
        outline: none;
        background: white;
      }

      /* Table */
      .table-wrap {
        background: white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
        flex: 1;
      }

      .data-table {
        width: 100%;
        border-collapse: collapse;
      }

      .data-table thead tr {
        background: #f8fafd;
        border-bottom: 2px solid #e8ecf4;
      }

      .data-table th {
        padding: 12px 14px;
        text-align: left;
        font-size: 10.5px;
        font-weight: 700;
        color: #8a8fa8;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        white-space: nowrap;
      }

      .th-check {
        width: 40px;
      }

      .data-table td {
        padding: 13px 14px;
        font-size: 13px;
        color: #333;
        border-bottom: 1px solid #f0f2f8;
      }

      .table-row {
        transition: background 0.15s;
        cursor: pointer;
      }
      .table-row:hover {
        background: #f8fafd;
      }
      .table-row:last-child td {
        border-bottom: none;
      }

      .td-id {
        color: #aaa;
        font-size: 12px;
      }
      .td-objet {
        font-weight: 600;
        color: #1a2744;
      }

      .status-badge {
        font-size: 12px;
        font-weight: 700;
      }

      .row-menu-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: #bbb;
        padding: 4px;
        border-radius: 6px;
        display: flex;
        align-items: center;
        transition: all 0.15s;
      }

      .row-menu-btn:hover {
        background: #f0f2f8;
        color: #555;
      }
      .row-menu-btn svg {
        width: 16px;
        height: 16px;
      }

      .empty-state {
        text-align: center;
        padding: 48px !important;
        color: #bbb;
        font-size: 13px;
      }

      .empty-state svg {
        width: 32px;
        height: 32px;
        display: block;
        margin: 0 auto 10px;
      }
    `,
  ],
})
export class MainLayoutComponent {
  sidebarCollapsed = false;
  activeNav = "Appels d'offres";
  searchQuery = "";
  searchDesignation = "";
  filterType = "";
  filterUser = "";
  filterDateStart = "";
  filterDateEnd = "";
  searchProject = "";

  navGroups = [
    {
      label: "Principal",
      items: [
        {
          label: "Accueil",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
        },
        {
          label: "Tableau de bord",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
        },
        {
          label: "Mes tâches",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
          badge: "3",
        },
      ],
    },
    {
      label: "Gestion",
      items: [
        {
          label: "Appels d'offres",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
        },
        {
          label: "Marchés publics",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
        },
        {
          label: "Lots / Chantiers",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
        },
        {
          label: "Projets & Roadmap",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
        },
      ],
    },
    {
      label: "Ressources",
      items: [
        {
          label: "Gestion ressources",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        },
        {
          label: "Missions & Frais",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
        },
      ],
    },
    {
      label: "Configuration",
      items: [
        {
          label: "Paramétrages",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        },
        {
          label: "Données de base",
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
        },
      ],
    },
  ];

  tenders: Tender[] = [
    {
      id: "",
      objet: "Projet pour romaissa",
      categorie: "Appel d'offre National",
      tiers: "--",
      dateDebut: "01-04-2025 à 12:16",
      dateFin: "17-04-2025 à 12:16",
      dateLivraison: "11-05-2025 à 00:00",
      statut: "Retrait du cahier des charges",
      statutColor: "#2196f3",
    },
    {
      id: "",
      objet: "Construction route nationale",
      categorie: "Appel d'offre International",
      tiers: "BTP Algérie",
      dateDebut: "15-03-2025 à 09:00",
      dateFin: "30-04-2025 à 17:00",
      dateLivraison: "01-06-2025 à 00:00",
      statut: "En cours",
      statutColor: "#16a34a",
    },
    {
      id: "",
      objet: "Rénovation bâtiment administratif",
      categorie: "Appel d'offre National",
      tiers: "Entreprise SARL",
      dateDebut: "01-02-2025 à 08:00",
      dateFin: "28-02-2025 à 17:00",
      dateLivraison: "15-03-2025 à 00:00",
      statut: "Clôturé",
      statutColor: "#ef4444",
    },
  ];

  constructor(private router: Router) {}

  get filteredTenders(): Tender[] {
    return this.tenders.filter(
      (t) =>
        t.objet.toLowerCase().includes(this.searchDesignation.toLowerCase()) &&
        t.objet.toLowerCase().includes(this.searchQuery.toLowerCase()),
    );
  }

  setActive(item: any): void {
    this.activeNav = item.label;
  }
  goToNewTender(): void {
    this.router.navigate(["/tenders/new"]);
  }
}
