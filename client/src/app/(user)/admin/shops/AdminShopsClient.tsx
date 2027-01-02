"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { USER_ROUTES } from "@/constants/user";
import { ADMIN_SHOPS_QUERY_KEY, fetchAllShops } from "@/lib/shopApi";
import { canCreateShop } from "@/lib/roles";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import ShopCard from "@/components/ShopCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AdminShopsClient = () => {
  const { data: session } = useSession();
  const [search, setSearch] = useState("");

  const { data: shops, isLoading, isError } = useQuery({
    queryKey: ADMIN_SHOPS_QUERY_KEY,
    queryFn: fetchAllShops,
  });

  const filteredShops = useMemo(() => {
    if (!shops) return shops;

    const normalizedSearch = search.trim().toLowerCase();
    if (!normalizedSearch) return shops;

    return shops.filter((shop) =>
      [shop.name, shop.area, shop.city, shop.district, shop.address].some((field) =>
        field?.toLowerCase().includes(normalizedSearch)
      )
    );
  }, [shops, search]);

  return (
    <PageCard
      title="Shops"
      description="All shops registered on the platform."
      action={
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, city, area..."
              className="pl-9"
            />
          </div>
          {canCreateShop(session?.user?.roles) && (
            <Button asChild>
              <Link href={USER_ROUTES.CREATE_SHOP}>
                <Plus className="h-4 w-4" />
                Create Store
              </Link>
            </Button>
          )}
        </div>
      }
    >
      {isLoading && <p>Loading shops...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load shops. Please try again later." />
      )}

      {!isLoading && !isError && filteredShops?.length === 0 && (
        <p className="text-sm text-muted-foreground">No shops found.</p>
      )}

      {!isLoading && !isError && filteredShops && filteredShops.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </PageCard>
  );
};

export default AdminShopsClient;
