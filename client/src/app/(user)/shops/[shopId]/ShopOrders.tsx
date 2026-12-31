"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, Pencil, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { cn } from "@/lib/utils";
import { ORDER_MESSAGES, ORDER_ROUTES, ORDER_STATUS } from "@/constants/order";
import { deleteOrder, fetchOrders, ordersQueryKey } from "@/lib/orderApi";
import { Order } from "@/types/order";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SectionErrorMessage from "@/components/SectionErrorMessage";

interface Props {
  shopId: number;
}

const STATUS_BADGE_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  [ORDER_STATUS.DRAFT]: "outline",
  [ORDER_STATUS.PENDING]: "secondary",
  [ORDER_STATUS.APPROVED]: "default",
  [ORDER_STATUS.CANCELLED]: "destructive",
  [ORDER_STATUS.DELIVERED]: "default",
};

const ORDER_STATUS_TABS = [
  "ALL",
  ORDER_STATUS.DRAFT,
  ORDER_STATUS.PENDING,
  ORDER_STATUS.APPROVED,
  ORDER_STATUS.CANCELLED,
  ORDER_STATUS.DELIVERED,
] as const;
type OrderStatusTab = (typeof ORDER_STATUS_TABS)[number];

const STATUS_TAB_STYLES: Record<OrderStatusTab, { active: string; inactive: string }> = {
  ALL: {
    active: "border-primary bg-primary text-primary-foreground",
    inactive: "border-natural-200 bg-natural-50 text-natural-600",
  },
  [ORDER_STATUS.DRAFT]: {
    active: "border-slate-600 bg-slate-600 text-white",
    inactive: "border-slate-300 bg-slate-50 text-slate-600",
  },
  [ORDER_STATUS.PENDING]: {
    active: "border-amber-600 bg-amber-600 text-white",
    inactive: "border-amber-300 bg-amber-50 text-amber-700",
  },
  [ORDER_STATUS.APPROVED]: {
    active: "border-green-600 bg-green-600 text-white",
    inactive: "border-green-300 bg-green-50 text-green-700",
  },
  [ORDER_STATUS.CANCELLED]: {
    active: "border-red-600 bg-red-600 text-white",
    inactive: "border-red-300 bg-red-50 text-red-700",
  },
  [ORDER_STATUS.DELIVERED]: {
    active: "border-blue-600 bg-blue-600 text-white",
    inactive: "border-blue-300 bg-blue-50 text-blue-700",
  },
};

const ShopOrders = ({ shopId }: Props) => {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<OrderStatusTab>("ALL");

  const { data: orders, isLoading, isError } = useQuery({
    queryKey: ordersQueryKey(shopId),
    queryFn: () => fetchOrders(shopId),
  });

  const filteredOrders =
    statusFilter === "ALL" ? orders : orders?.filter((order) => order.status === statusFilter);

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
      await queryClient.invalidateQueries({
        queryKey: ordersQueryKey(shopId),
        refetchType: "all",
      });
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

      {!isLoading && !isError && orders && orders.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {ORDER_STATUS_TABS.map((status) => {
            const count =
              status === "ALL"
                ? orders.length
                : orders.filter((order) => order.status === status).length;

            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors outline-none focus:outline-none focus-visible:outline-none",
                  statusFilter === status
                    ? STATUS_TAB_STYLES[status].active
                    : STATUS_TAB_STYLES[status].inactive
                )}
              >
                {status === "ALL" ? "All" : status}
                <span
                  className={cn(
                    "rounded-full px-1.5 text-[10px]",
                    statusFilter === status ? "bg-white/20" : "bg-black/10"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {isLoading && <p>Loading orders...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load orders. Please try again later." />
      )}

      {!isLoading && !isError && orders?.length === 0 && (
        <p className="text-sm text-muted-foreground">No orders found for this shop.</p>
      )}

      {!isLoading && !isError && orders && orders.length > 0 && filteredOrders?.length === 0 && (
        <p className="text-sm text-muted-foreground">No orders match this status.</p>
      )}

      {!isLoading && !isError && filteredOrders && filteredOrders.length > 0 && (
        <div className="space-y-3">
          {filteredOrders.map((order) => (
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
                {order.status === ORDER_STATUS.DRAFT && (
                  <Button variant="outline" size="sm" asChild>
                    <Link href={ORDER_ROUTES.EDIT(shopId, order.id)}>
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                )}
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
