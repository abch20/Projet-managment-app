import { Routes } from "@angular/router";
import { TenderListComponent } from "./pages/tender-list/tender-list.component";

export const tendersRoutes: Routes = [
  {
    path: "",
    component: TenderListComponent,
  },
  {
    path: "new",
    loadComponent: () =>
      import("./pages/tender-form/tender-form.component").then(
        (m) => m.TenderFormComponent,
      ),
  },
  {
    path: ":id",
    loadComponent: () =>
      import("./pages/tender-detail/tender-detail.component").then(
        (m) => m.TenderDetailComponent,
      ),
  },
];
