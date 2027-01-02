"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { USER_ROUTES } from "@/constants/user";
import { SHOPS_QUERY_KEY, fetchShops } from "@/lib/shopApi";
import { canCreateShop } from "@/lib/roles";
import { Button } from "@/components/ui/button";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import ShopCard from "@/components/ShopCard";

export default function DashboardClient() {
  const { data: session } = useSession();
  const { data: shops, isLoading, isError } = useQuery({
    queryKey: SHOPS_QUERY_KEY,
    queryFn: fetchShops,
  });

  return (
    <PageCard
      title="Your Shops"
      action={
        canCreateShop(session?.user?.roles) ? (
          <Button asChild>
            <Link href={USER_ROUTES.CREATE_SHOP}>
              <Plus className="h-4 w-4" />
              Create Store
            </Link>
          </Button>
        ) : undefined
      }
    >
      {isLoading && <p>Loading shops...</p>}

      {isError && <SectionErrorMessage message="Failed to load your shops. Please try again later." />}

      {!isLoading && !isError && shops?.length === 0 && (
        <p>You don&apos;t have any shops yet.</p>
      )}

      {!isLoading && !isError && shops && shops.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </PageCard>
  );
}
