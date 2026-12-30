import { PropsWithChildren } from "react";
import UserLayoutClient from "@/components/layout/user/UserLayoutClient";

export default function UserLayout({ children }: PropsWithChildren) {
  return <UserLayoutClient>{children}</UserLayoutClient>;
}
