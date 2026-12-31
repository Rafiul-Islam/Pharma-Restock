export interface Shop {
  id: number;
  name: string;
  area: string;
  city: string;
  district: string;
  address: string;
}

export interface ShopCreateRequest {
  name: string;
  area: string;
  city: string;
  district: string;
  address: string;
}
