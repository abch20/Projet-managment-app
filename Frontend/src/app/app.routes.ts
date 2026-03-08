import { Routes } from "@angular/router";
import { authGuard } from "./core/guards/auth.guard";

export const routes: Routes = [
  {
    path: "auth",
    loadChildren: () =>
      import("./features/auth/auth.routes").then((m) => m.authRoutes),
  },
  {
    path: "",
    loadComponent: () =>
      import("./layout/main-layout/main-layout.component").then(
        (m) => m.MainLayoutComponent,
      ),
    canActivate: [authGuard],
    children: [
      {
        path: "",
        redirectTo: "dashboard",
        pathMatch: "full",
      },
      {
        path: "dashboard",
        loadChildren: () =>
          import("./features/dashboard/dashboard.routes").then(
            (m) => m.dashboardRoutes,
          ),
      },
      {
        path: "tenders",
        loadChildren: () =>
          import("./features/tenders/tenders.routes").then(
            (m) => m.tendersRoutes,
          ),
      },
      {
        path: "projects",
        loadChildren: () =>
          import("./features/projects/projects.routes").then(
            (m) => m.projectsRoutes,
          ),
      },
      {
        path: "bids",
        loadChildren: () =>
          import("./features/bids/bids.routes").then((m) => m.bidsRoutes),
      },
      {
        path: "resources",
        loadChildren: () =>
          import("./features/resources/resources.routes").then(
            (m) => m.resourcesRoutes,
          ),
      },
      {
        path: "settings",
        loadChildren: () =>
          import("./features/settings/settings.routes").then(
            (m) => m.settingsRoutes,
          ),
      },
    ],
  },
  {
    path: "**",
    redirectTo: "dashboard",
  },
];
