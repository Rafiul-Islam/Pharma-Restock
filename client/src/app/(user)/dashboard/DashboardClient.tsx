"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { Shop } from "@/types/shop";
import { SHOP_MESSAGES, USER_ROUTES } from "@/constants/user";
import { SHOPS_QUERY_KEY, deleteShop, fetchShops } from "@/lib/shopApi";
import { Button } from "@/components/ui/button";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import ShopCard from "@/components/ShopCard";

export default function DashboardClient() {
  const queryClient = useQueryClient();

  const { data: shops, isLoading, isError } = useQuery({
    queryKey: SHOPS_QUERY_KEY,
    queryFn: fetchShops,
  });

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
      await queryClient.invalidateQueries({ queryKey: SHOPS_QUERY_KEY });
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
      title="Your Shops"
      action={
        <Button asChild>
          <Link href={USER_ROUTES.CREATE_SHOP}>
            <Plus className="h-4 w-4" />
            Create Store
          </Link>
        </Button>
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
            <ShopCard key={shop.id} shop={shop} onDelete={handleDeleteShop} />
          ))}
        </div>
      )}
    </PageCard>
  );
}
