import { NextAuthOptions, Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import httpClient, { isAxiosError } from "@/lib/http-client";
import {
  CredentialsType,
  CustomUserType,
  ERROR_TYPE_TO_FORCE_LOGOUT,
} from "@/types/auth";
import { JWT } from "next-auth/jwt";
import {
  AUTH_API_ENDPOINTS,
  AUTH_MESSAGES,
  AUTH_ROUTES,
} from "@/constants/auth";
import { WEBSITE_ROUTES } from "@/constants/website";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  payload: T;
  timestamp: string;
}

function getJwtExpiry(token: string): number | null {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;

    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(
      Buffer.from(base64, "base64").toString("utf-8")
    );

    if (!payload.exp) return null;

    return payload.exp * 1000;
  } catch (error) {
    console.error("Failed to decode JWT:", error);
    return null;
  }
}

async function refreshAccessToken(token: JWT): Promise<JWT> {
  try {
    const { data } = await httpClient.post<ApiResponse<CustomUserType>>(
      AUTH_API_ENDPOINTS.REFRESH,
      {
        refreshToken: token.refreshToken,
      }
    );

    const refreshedTokens = data.payload;

    return {
      ...token,
      id: refreshedTokens.id,
      name: refreshedTokens.name,
      email: refreshedTokens.email,
      isVerified: refreshedTokens.isVerified,
      roles: refreshedTokens.roles,
      permissions: refreshedTokens.permissions,
      accessToken: refreshedTokens.accessToken,
      refreshToken: refreshedTokens.refreshToken,
      accessTokenExpires: getJwtExpiry(refreshedTokens.accessToken),
      error: undefined,
    };
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      console.warn("Refresh token invalid/expired (401). Forcing sign-out.");

      return {
        ...token,
        accessToken: undefined,
        refreshToken: undefined,
        accessTokenExpires: undefined,
        error: ERROR_TYPE_TO_FORCE_LOGOUT,
      };
    }

    console.error("Error refreshing access token:", err);

    return {
      ...token,
      error: ERROR_TYPE_TO_FORCE_LOGOUT,
    };
  }
}

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {},

      authorize: async (credentials) => {
        try {
          const { email, password, token } =
            credentials as CredentialsType;

          if (!email || !password) {
            throw new Error(AUTH_MESSAGES.SIGN_IN.FAILURE);
          }

          const { data } = await httpClient.post<
            ApiResponse<CustomUserType>
          >(
            AUTH_API_ENDPOINTS.SIGN_IN.CREDENTIALS,
            {
              token,
              username: email,
              password,
            }
          );

          if (!data?.success || !data.payload) {
            return null;
          }

          const user = data.payload;

          return {
            ...user,
            id: String(user.id),
          };
        } catch (err: unknown) {
          if (isAxiosError(err)) {
            console.log(err.message);
            throw new Error(
              err?.response?.data?.message ||
                AUTH_MESSAGES.SIGN_IN.FAILURE
            );
          }

          throw new Error(AUTH_MESSAGES.SIGN_IN.FAILURE);
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }): Promise<JWT> {
      // --- First-time login ---
      if (user) {
        const userData = user as CustomUserType;

        return {
          ...token,
          id: userData.id,
          name: userData.name,
          email: userData.email,
          isVerified: userData.isVerified,
          roles: userData.roles,
          permissions: userData.permissions,
          accessToken: userData.accessToken,
          refreshToken: userData.refreshToken,
          accessTokenExpires: getJwtExpiry(userData.accessToken),
          error: undefined,
        };
      }

      // --- Update user name ---
      if (trigger === "update" && session?.name) {
        return {
          ...token,
          name: session.name,
        };
      }

      // --- Returning user: token still valid? ---
      if (
        token.accessTokenExpires &&
        Date.now() < token.accessTokenExpires
      ) {
        return token;
      }

      // --- Access token expired: refresh ---
      return await refreshAccessToken(token);
    },

    async session({
      session,
      token,
    }: {
      session: Session;
      token: JWT;
    }) {
      session.user = {
        ...session.user,
        id: token.id,
        name: token.name ?? "",
        email: token.email ?? "",
        image: token.image ?? "",
        isVerified: token.isVerified ?? false,
        roles: token.roles ?? [],
        permissions: token.permissions ?? [],
        accessToken: token.accessToken ?? "",
        refreshToken: token.refreshToken ?? "",
        accessTokenExpires: token.accessTokenExpires,
      };

      if (token.error) {
        session.error = token.error;
      }

      return session;
    },

    async redirect({ url, baseUrl }) {
      // Allow relative callback URLs
      if (url.startsWith(WEBSITE_ROUTES.HOME)) {
        return `${baseUrl}${url}`;
      }

      // Allow callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) {
        return url;
      }

      return baseUrl;
    },
  },

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: AUTH_ROUTES.SIGN_IN,
  },

  secret: process.env.NEXTAUTH_SECRET,
};

export default authOptions;