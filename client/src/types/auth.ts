export interface Role {
  id: number;
  name: string;
  label: string;
}

export interface Permission {
  id: number;
  name: string;
  label: string;
}

export interface CredentialsType {
  email: string,
  password: string,
  token: string
}

export interface CustomUserType {
  id: number;
  name: string;
  email: string;
  isVerified: boolean;
  roles: Role[];
  permissions: Permission[];
  accessToken: string;
  refreshToken: string;
}

export type LoginResult = {
  success: boolean;
  error?: string;
  result?: {
    ok?: boolean;
    url?: string | null;
    status?: number;
  };
};

export interface RefreshTokenResponse {
  refreshToken: string;
}

export const ERROR_TYPE_TO_FORCE_LOGOUT = "RefreshAccessTokenError";