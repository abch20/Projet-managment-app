import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";

@Component({
  selector: "app-resource-list",
  standalone: true,
  imports: [CommonModule],
  template: `<h2>Resources</h2>`,
})
export class ResourceListComponent {}
