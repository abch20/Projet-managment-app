import { Pipe, PipeTransform } from "@angular/core";
import { TenderStatusCode } from "../models/tender.model";

@Pipe({
  name: "statusLabel",
  standalone: true,
})
export class StatusLabelPipe implements PipeTransform {
  transform(value: TenderStatusCode | string): string {
    const statusLabels: Record<TenderStatusCode, string> = {
      [TenderStatusCode.Draft]: "Brouillon",
      [TenderStatusCode.Published]: "Publié",
      [TenderStatusCode.Open]: "Ouvert",
      [TenderStatusCode.Closed]: "Clôturé",
      [TenderStatusCode.Pending]: "En attente",
      [TenderStatusCode.Awarded]: "Attribué",
      [TenderStatusCode.Cancelled]: "Annulé",
    };

    return statusLabels[value as TenderStatusCode] || value;
  }
}
