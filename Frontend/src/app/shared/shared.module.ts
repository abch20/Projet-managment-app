import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { CurrencyDzPipe } from "./pipes/currency-dz.pipe";
import { StatusLabelPipe } from "./pipes/status-label.pipe";

@NgModule({
  declarations: [],
  imports: [CommonModule, StatusLabelPipe, CurrencyDzPipe],
  exports: [StatusLabelPipe, CurrencyDzPipe],
})
export class SharedModule {}
