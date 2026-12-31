"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Pencil, Save, X } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { isAxiosError } from "@/lib/http-client";
import { USER_ROUTES } from "@/constants/user";
import { ORDER_MESSAGES } from "@/constants/order";
import {
  fetchOrder,
  ordersQueryKey,
  orderQueryKey,
  updateOrderItems,
  UpdateOrderItemInput,
} from "@/lib/orderApi";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Props {
  shopId: number;
  orderId: string;
}

const OrderDetailsClient = ({ shopId, orderId }: Props) => {
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(searchParams.get("edit") === "true");
  const [quantities, setQuantities] = useState<Record<number, string>>({});
  const [isSaving, setIsSaving] = useState(false);

  const { data: order, isLoading, isError } = useQuery({
    queryKey: orderQueryKey(shopId, orderId),
    queryFn: () => fetchOrder(shopId, orderId),
  });

  useEffect(() => {
    if (!order) return;
    setQuantities(
      Object.fromEntries(
        order.cartItems.map((item) => [item.medicine.id, String(item.quantity)])
      )
    );
  }, [order]);

  const { mutateAsync: saveItems } = useMutation({
    mutationFn: (medicines: UpdateOrderItemInput[]) =>
      updateOrderItems(shopId, orderId, medicines),
  });

  const handleCancelEdit = () => {
    if (order) {
      setQuantities(
        Object.fromEntries(
          order.cartItems.map((item) => [item.medicine.id, String(item.quantity)])
        )
      );
    }
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!order) return;

    const medicines: UpdateOrderItemInput[] = order.cartItems.map((item) => ({
      medicineId: item.medicine.id,
      quantity: Number(quantities[item.medicine.id]) || 0,
    }));

    try {
      setIsSaving(true);
      await saveItems(medicines);
      await queryClient.invalidateQueries({ queryKey: orderQueryKey(shopId, orderId) });
      await queryClient.invalidateQueries({ queryKey: ordersQueryKey(shopId) });
      toast.success(ORDER_MESSAGES.UPDATE.SUCCESS);
      setIsEditing(false);
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.UPDATE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PageCard
      title="Order Details"
      action={
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={USER_ROUTES.SHOP_DETAILS(shopId)}>
              <ArrowLeft className="h-4 w-4" />
              Back to Shop
            </Link>
          </Button>
          {!isLoading && !isError && order && !isEditing && (
            <Button onClick={() => setIsEditing(true)}>
              <Pencil className="h-4 w-4" />
              Edit
            </Button>
          )}
        </div>
      }
    >
      {isLoading && <p>Loading order details...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load order details. Please try again later." />
      )}

      {!isLoading && !isError && !order && (
        <SectionErrorMessage message="Order not found." />
      )}

      {!isLoading && !isError && order && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-semibold">{order.title}</h2>
            <Badge>{order.status}</Badge>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted-foreground">Shop</dt>
              <dd className="font-medium">{order.shop.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Total</dt>
              <dd className="font-medium">{order.total}</dd>
            </div>
          </dl>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Power</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Last Updated By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.cartItems.map((item) => (
                <TableRow key={item.medicine.id}>
                  <TableCell>{item.medicine.name}</TableCell>
                  <TableCell>{item.medicine.company}</TableCell>
                  <TableCell>{item.medicine.power}</TableCell>
                  <TableCell>
                    {isEditing ? (
                      <Input
                        type="number"
                        min={0}
                        className="w-24"
                        value={quantities[item.medicine.id] ?? ""}
                        onChange={(e) =>
                          setQuantities((prev) => ({
                            ...prev,
                            [item.medicine.id]: e.target.value,
                          }))
                        }
                      />
                    ) : (
                      item.quantity
                    )}
                  </TableCell>
                  <TableCell>{item.lastUpdatedBy}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {isEditing && (
            <div className="flex justify-end gap-2 border-t pt-4">
              <Button variant="outline" onClick={handleCancelEdit} disabled={isSaving}>
                <X className="h-4 w-4" />
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={isSaving}>
                <Save className="h-4 w-4" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          )}
        </div>
      )}
    </PageCard>
  );
};

export default OrderDetailsClient;
