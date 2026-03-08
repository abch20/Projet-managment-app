import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "currencyDz",
  standalone: true,
})
export class CurrencyDzPipe implements PipeTransform {
  transform(value: number, currency: string = "DZD"): string {
    if (value == null) return "";

    const formatted = new Intl.NumberFormat("fr-DZ", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
    }).format(value);

    return formatted;
  }
}
