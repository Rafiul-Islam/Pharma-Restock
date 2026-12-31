"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { ADMIN_SHOPS_QUERY_KEY, deleteShop, fetchAllShops } from "@/lib/shopApi";
import { SHOP_MESSAGES } from "@/constants/user";
import { Shop } from "@/types/shop";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import ShopCard from "@/components/ShopCard";
import { Input } from "@/components/ui/input";

const AdminShopsClient = () => {
  const queryClient = useQueryClient();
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

  const { mutateAsync: removeShop } = useMutation({
    mutationFn: deleteShop,
  });

  const handleDeleteShop = async (shop: Shop) => {
    const result = await Swal.fire({
      title: SHOP_MESSAGES.DELETE.CONFIRM_TITLE,
      text: `${SHOP_MESSAGES.DELETE.CONFIRM_TEXT} (${shop.name})`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      await removeShop(shop.id);
      await queryClient.invalidateQueries({ queryKey: ADMIN_SHOPS_QUERY_KEY });
      toast.success(SHOP_MESSAGES.DELETE.SUCCESS);
    } catch (error: unknown) {
      let message = SHOP_MESSAGES.DELETE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    }
  };

  return (
    <PageCard
      title="Shops"
      description="All shops registered on the platform."
      action={
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, city, area..."
            className="pl-9"
          />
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
            <ShopCard key={shop.id} shop={shop} onDelete={handleDeleteShop} />
          ))}
        </div>
      )}
    </PageCard>
  );
};

export default AdminShopsClient;
