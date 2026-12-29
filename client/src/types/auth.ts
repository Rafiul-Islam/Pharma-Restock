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
  isVarified: boolean;
  roles: Role[];
  permissions: Permission[];
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenResponse {
  refreshToken: string;
}

export const ERROR_TYPE_TO_FORCE_LOGOUT = "RefreshAccessTokenError";