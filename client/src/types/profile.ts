export interface DeliveryInformation {
  receiverName: string;
  receiverPhone: string;
  addressLine: string;
  district: string;
  postalCode: string;
}

export interface UserInfoRespons {
  fullName: string;
  phone: string;
  gender: string;
  country: string;
  image: string
}

export interface UserInfoUpdateRequest {
  fullName: string;
  phone: string;
  gender: string;
  country: string;
}

export interface UserInfoUpdateResponse {
  identifier: string;
  fullName: string;
  email: string;
  phone: string;
  imageUrl: string;
}