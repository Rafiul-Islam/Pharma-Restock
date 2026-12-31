"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, MapPin, Store, Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { SHOP_MESSAGES, USER_ROUTES } from "@/constants/user";
import { SHOPS_QUERY_KEY, deleteShop, fetchShops } from "@/lib/shopApi";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Button } from "@/components/ui/button";

interface Props {
  shopId: number;
}

const ShopDetailsClient = ({ shopId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: shop, isLoading, isError } = useQuery({
    queryKey: SHOPS_QUERY_KEY,
    queryFn: fetchShops,
    select: (shops) => shops.find((item) => item.id === shopId),
  });

  const { mutateAsync: removeShop } = useMutation({
    mutationFn: deleteShop,
  });

  const handleDeleteShop = async () => {
    if (!shop) return;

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
      router.push(USER_ROUTES.DASHBOARD);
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

          <div className="flex justify-end border-t pt-4">
            <Button
              variant="outline"
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={handleDeleteShop}
            >
              <Trash2 className="h-4 w-4" />
              Delete Shop
            </Button>
          </div>
        </div>
      )}
    </PageCard>
  );
};

export default ShopDetailsClient;
