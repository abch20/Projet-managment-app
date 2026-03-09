import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "currencyDz",
  standalone: true,
})
export class CurrencyDzPipe implements PipeTransform {
  transform(value: number, currency: string = "DZD"): string {
    if (!value) return "0 " + currency;
    return value.toLocaleString("fr-DZ") + " " + currency;
  }
}
