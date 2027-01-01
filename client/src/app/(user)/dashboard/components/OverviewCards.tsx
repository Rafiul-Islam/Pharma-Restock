import Link from "next/link";
import { LucideIcon, Store, Users, Pill, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { USER_ROUTES } from "@/constants/user";
import { AdminDashboard } from "@/types/admin";

interface OverviewCard {
  title: string;
  description: string;
  icon: LucideIcon;
  value?: number;
  href: string;
  accent: string;
}

interface Props {
  dashboard?: AdminDashboard;
  isLoading: boolean;
}

const OverviewCards = ({ dashboard, isLoading }: Props) => {
  const cards: OverviewCard[] = [
    {
      title: "Shops",
      description: "Platform-wide shop oversight",
      icon: Store,
      value: dashboard?.shopCount,
      href: USER_ROUTES.ADMIN_SHOPS,
      accent: "from-blue-500/15 text-blue-600",
    },
    {
      title: "Users",
      description: "Manage platform users and employees",
      icon: Users,
      value: dashboard?.userCount,
      href: USER_ROUTES.ADMIN_USERS,
      accent: "from-violet-500/15 text-violet-600",
    },
    {
      title: "Medicine Companies",
      description: "Manage medicine companies and catalog",
      icon: Building2,
      value: dashboard?.medicineCompanyCount,
      href: USER_ROUTES.ADMIN_MEDICINE_COMPANIES,
      accent: "from-amber-500/15 text-amber-600",
    },
    {
      title: "Medicines",
      description: "Manage the medicine catalog",
      icon: Pill,
      value: dashboard?.medicineCount,
      href: USER_ROUTES.ADMIN_MEDICINES,
      accent: "from-emerald-500/15 text-emerald-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ title, description, icon: Icon, value, href, accent }) => (
        <Link key={title} href={href} className="block">
          <Card className="group relative h-full overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
            <div
              className={cn(
                "pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-70 transition-transform duration-300 group-hover:scale-110",
                accent,
              )}
            />
            <CardContent className="relative flex flex-col gap-4 p-5">
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br",
                  accent,
                )}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div>
                {isLoading ? (
                  <Skeleton className="h-9 w-16" />
                ) : (
                  <p className="text-3xl font-bold tracking-tight">{value ?? 0}</p>
                )}
                <p className="mt-1 text-sm font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default OverviewCards;
