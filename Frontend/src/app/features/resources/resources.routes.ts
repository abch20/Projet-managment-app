import { Routes } from "@angular/router";

export const resourcesRoutes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./resource-list.component").then(
        (m) => m.ResourceListComponent,
      ),
  },
];
