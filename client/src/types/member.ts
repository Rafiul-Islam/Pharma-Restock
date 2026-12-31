import { Permission, Role } from "@/types/auth";

export interface Member {
  id: number;
  name: string;
  email: string;
  isVerified: boolean;
  roles: Role[];
  permissions: Permission[];
}

export interface MemberAddRequest {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface MemberUpdateRolesRequest {
  roles: string[];
}
