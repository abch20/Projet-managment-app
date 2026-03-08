export interface Tender {
  id: number;
  title: string;
  description: string;
  status: TenderStatus;
  openingDate: Date;
  closingDate: Date;
  budget: Money;
  requirements: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface TenderStatus {
  id: number;
  code: string;
  name: string;
  description: string;
  isActive: boolean;
}

export interface Money {
  amount: number;
  currency: string;
}

export enum TenderStatusCode {
  Draft = "Draft",
  Published = "Published",
  Open = "Open",
  Closed = "Closed",
  Awarded = "Awarded",
  Cancelled = "Cancelled",
}
