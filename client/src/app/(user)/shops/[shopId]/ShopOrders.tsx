"use client";

import Link from "next/link";
import { Eye, Pencil, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { ORDER_MESSAGES, ORDER_ROUTES } from "@/constants/order";
import { deleteOrder, fetchOrders, ordersQueryKey } from "@/lib/orderApi";
import { Order } from "@/types/order";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SectionErrorMessage from "@/components/SectionErrorMessage";

interface Props {
  shopId: number;
}

const STATUS_BADGE_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  DRAFT: "outline",
  PENDING: "secondary",
  APPROVED: "default",
  DELIVERED: "default",
};

const ShopOrders = ({ shopId }: Props) => {
  const queryClient = useQueryClient();

  const { data: orders, isLoading, isError } = useQuery({
    queryKey: ordersQueryKey(shopId),
    queryFn: () => fetchOrders(shopId),
  });

  const { mutateAsync: removeOrder } = useMutation({
    mutationFn: (orderId: string) => deleteOrder(shopId, orderId),
  });

  const handleDeleteOrder = async (order: Order) => {
    const result = await Swal.fire({
      title: ORDER_MESSAGES.DELETE.CONFIRM_TITLE,
      text: `${ORDER_MESSAGES.DELETE.CONFIRM_TEXT} (${order.title})`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      await removeOrder(order.id);
      await queryClient.invalidateQueries({ queryKey: ordersQueryKey(shopId) });
      toast.success(ORDER_MESSAGES.DELETE.SUCCESS);
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.DELETE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    }
  };

  return (
    <div className="border-t pt-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Orders</h3>
        </div>
        <Button asChild>
          <Link href={ORDER_ROUTES.ADD(shopId)}>
            <Plus className="h-4 w-4" />
            Add Order
          </Link>
        </Button>
      </div>

      {isLoading && <p>Loading orders...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load orders. Please try again later." />
      )}

      {!isLoading && !isError && orders?.length === 0 && (
        <p className="text-sm text-muted-foreground">No orders found for this shop.</p>
      )}

      {!isLoading && !isError && orders && orders.length > 0 && (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{order.title}</p>
                  <Badge variant={STATUS_BADGE_VARIANT[order.status] ?? "secondary"}>
                    {order.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {order.cartItems.length} item{order.cartItems.length === 1 ? "" : "s"} · Total: {order.total}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href={ORDER_ROUTES.DETAILS(shopId, order.id)}>
                    <Eye className="h-4 w-4" />
                    View
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href={ORDER_ROUTES.EDIT(shopId, order.id)}>
                    <Pencil className="h-4 w-4" />
                    Edit
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => handleDeleteOrder(order)}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopOrders;
