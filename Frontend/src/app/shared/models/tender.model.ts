export interface Money {
  amount: number;
  currency: string;
}

export interface Tender {
  id: number;
  title: string;
  description: string;
  status: TenderStatusCode;
  openingDate: Date;
  closingDate: Date;
  budget: Money;
  requirements: string;
  createdAt: Date;
}

export enum TenderStatusCode {
  Draft = "draft",
  Published = "published",
  Open = "open",
  Closed = "closed",
  Pending = "pending",
  Awarded = "awarded",
  Cancelled = "cancelled",
}