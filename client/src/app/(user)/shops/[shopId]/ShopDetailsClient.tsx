"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, Store, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { USER_ROUTES } from "@/constants/user";
import { SHOPS_QUERY_KEY, fetchShops } from "@/lib/shopApi";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Button } from "@/components/ui/button";
import ShopOrders from "@/app/(user)/shops/[shopId]/ShopOrders";

interface Props {
  shopId: number;
}

const ShopDetailsClient = ({ shopId }: Props) => {
  const { data: shop, isLoading, isError } = useQuery({
    queryKey: SHOPS_QUERY_KEY,
    queryFn: fetchShops,
    select: (shops) => shops.find((item) => item.id === shopId),
  });

  return (
    <PageCard
      title="Shop Details"
      action={
        <Button variant="outline" asChild>
          <Link href={USER_ROUTES.DASHBOARD}>
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      }
    >
      {isLoading && <p>Loading shop details...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load shop details. Please try again later." />
      )}

      {!isLoading && !isError && !shop && (
        <SectionErrorMessage message="Shop not found." />
      )}

      {!isLoading && !isError && shop && (
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Store className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-xl font-semibold">{shop.name}</h2>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted-foreground">Area</dt>
              <dd className="font-medium">{shop.area}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">City</dt>
              <dd className="font-medium">{shop.city}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">District</dt>
              <dd className="font-medium">{shop.district}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Address
              </dt>
              <dd className="font-medium">{shop.address}</dd>
            </div>
          </dl>

          <div className="flex justify-end">
            <Button className="bg-blue-600 text-white hover:bg-blue-700" asChild>
              <Link href={USER_ROUTES.SHOP_EMPLOYEES(shopId)}>
                <Users className="h-4 w-4" />
                Employees
              </Link>
            </Button>
          </div>

          <ShopOrders shopId={shopId} />
        </div>
      )}
    </PageCard>
  );
};

export default ShopDetailsClient;
