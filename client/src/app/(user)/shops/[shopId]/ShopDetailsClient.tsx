"use client";

import Link from "next/link";
import { ArrowLeft, Store, Trash2, UserPlus, Users } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { SHOP_MESSAGES, USER_ROUTES } from "@/constants/user";
import { REPRESENTATIVE_ROUTES } from "@/constants/representative";
import { SHOPS_QUERY_KEY, deleteShop, fetchShops } from "@/lib/shopApi";
import { isShopSalesperson } from "@/lib/roles";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import ShopOrders from "@/app/(user)/shops/[shopId]/ShopOrders";

interface Props {
  shopId: number;
}

const ShopDetailsClient = ({ shopId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const canManageShop = !isShopSalesperson(session?.user?.roles);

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
      await queryClient.invalidateQueries({ queryKey: SHOPS_QUERY_KEY, refetchType: "all" });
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
        <div className="flex items-center gap-2">
          {canManageShop && shop && (
            <Button variant="destructive" onClick={handleDeleteShop}>
              <Trash2 className="h-4 w-4" />
              Delete Shop
            </Button>
          )}
          <Button variant="outline" asChild>
            <Link href={USER_ROUTES.DASHBOARD}>
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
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

          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="w-40 text-sm text-muted-foreground">Area</TableCell>
                <TableCell className="font-medium">{shop.area}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="text-sm text-muted-foreground">City</TableCell>
                <TableCell className="font-medium">{shop.city}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="text-sm text-muted-foreground">District</TableCell>
                <TableCell className="font-medium">{shop.district}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="text-sm text-muted-foreground">Address</TableCell>
                <TableCell className="font-medium">{shop.address}</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          {canManageShop && (
            <div className="flex justify-end gap-2">
              <Button className="bg-emerald-600 text-white hover:bg-emerald-700" asChild>
                <Link href={REPRESENTATIVE_ROUTES.ADD(shopId)}>
                  <UserPlus className="h-4 w-4" />
                  Add Company Representative
                </Link>
              </Button>
              <Button className="bg-blue-600 text-white hover:bg-blue-700" asChild>
                <Link href={USER_ROUTES.SHOP_EMPLOYEES(shopId)}>
                  <Users className="h-4 w-4" />
                  Employees
                </Link>
              </Button>
            </div>
          )}

          <ShopOrders shopId={shopId} />
        </div>
      )}
    </PageCard>
  );
};

export default ShopDetailsClient;
