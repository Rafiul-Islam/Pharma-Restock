"use client";

import Link from "next/link";
import { Eye, MapPin, Plus, Store, Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { Shop } from "@/types/shop";
import { SHOP_MESSAGES, USER_ROUTES } from "@/constants/user";
import { SHOPS_QUERY_KEY, deleteShop, fetchShops } from "@/lib/shopApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";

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
            <Card key={shop.id}>
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Store className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="flex-1 text-base">{shop.name}</CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  aria-label={`Delete ${shop.name}`}
                  onClick={() => handleDeleteShop(shop)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-1.5 text-sm text-muted-foreground">
                <p>{shop.area}, {shop.city}</p>
                <p>{shop.district}</p>
                <div className="flex items-start gap-1.5 pt-1">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{shop.address}</span>
                </div>
                <div className="pt-3">
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href={USER_ROUTES.SHOP_DETAILS(shop.id)}>
                      <Eye className="h-4 w-4" />
                      View
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PageCard>
  );
}
