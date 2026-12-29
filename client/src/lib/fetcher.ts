import {getSession} from "next-auth/react";
import {LANGUAGE_COOKIE_KEY} from "@/lib/i18n/settings";

const resolveApiLanguage = async (): Promise<"BN" | "EN"> => {
  if (typeof document !== "undefined") {
    const cookieLanguage = document.cookie
      .split("; ")
      .find((cookie) => cookie.startsWith(`${LANGUAGE_COOKIE_KEY}=`))
      ?.split("=")[1]
      ?.toLowerCase();

    return cookieLanguage === "bn" ? "BN" : "EN";
  }

  try {
    const {cookies} = await import("next/headers");
    const cookieStore = await cookies();
    const cookieLanguage = cookieStore.get(LANGUAGE_COOKIE_KEY)?.value?.toLowerCase();

    return cookieLanguage === "bn" ? "BN" : "EN";
  } catch {
    return "EN";
  }
};

export const fetcher = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const url = new URL(`${process.env.NEXT_PUBLIC_BASE_API_URL}${path}`);
  if (!url.searchParams.has("language")) {
    url.searchParams.set("language", await resolveApiLanguage());
  }

  const session = await getSession(); // works in client components

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options?.headers as Record<string, string> || {}),
  };

  if (session?.user?.accessToken) {
    headers.Authorization = `Bearer ${session.user.accessToken}`;
  }

  try {
    const res = await fetch(url.toString(), {
      ...options,
      headers,
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status} - ${res.statusText}`);
    }

    return await res.json() as T;
  } catch (err) {
    console.error("Fetcher error:", err);
    throw err;
  }
};