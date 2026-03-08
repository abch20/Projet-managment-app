export interface Bid {
  id: number;
  tenderId: number;
  bidderId: string;
  amount: number;
  currency: string;
  proposal: string;
  submittedAt: Date;
  status: string;
}

export interface Bidder {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
}
