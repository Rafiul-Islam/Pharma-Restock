export interface Shop {
  id: number;
  name: string;
  area: string;
  city: string;
  district: string;
  address: string;
  verified: boolean;
}

export type ShopVerificationFilter = "VERIFIED" | "UNVERIFIED";

export interface ShopCreateRequest {
  name: string;
  area: string;
  city: string;
  district: string;
  address: string;
}
