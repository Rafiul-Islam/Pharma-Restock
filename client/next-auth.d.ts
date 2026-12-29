import "next-auth";
import { DefaultSession, DefaultUser } from "next-auth";
import { JWT as DefaultJWT } from "next-auth/jwt";

interface Role {
  id: number;
  name: string;
  label: string;
}

interface Permission {
  id: number;
  name: string;
  label: string;
}

declare module "next-auth" {
  interface User extends DefaultUser {
    id: number;
    name: string;
    email: string;
    isVerified: boolean;
    roles: Role[];
    permissions: Permission[];
    accessToken: string;
    refreshToken: string;
  }

  interface Session {
    user: {
      id: number;
      isVerified: boolean;
      roles: Role[];
      permissions: Permission[];
      accessToken: string;
      refreshToken: string;
    } & DefaultSession["user"];

    error?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: number;
    name: string;
    email: string;
    isVerified: boolean;
    roles: Role[];
    permissions: Permission[];
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpires?: number | null;
    error?: string;
  }
}