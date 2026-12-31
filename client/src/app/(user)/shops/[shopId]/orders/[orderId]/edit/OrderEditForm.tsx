"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Plus, Save, Trash2, X } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { ORDER_MESSAGES, ORDER_ROUTES, ORDER_STATUS } from "@/constants/order";
import {
  clearOrderItems,
  fetchOrder,
  ordersQueryKey,
  orderQueryKey,
  updateOrderItems,
  UpdateOrderItemInput,
} from "@/lib/orderApi";
import { MEDICINES_QUERY_KEY, MEDICINES_STALE_TIME, fetchMedicines } from "@/lib/medicineApi";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import SearchableSelectField from "@/components/SearchableSelectField";
import InputField from "@/components/InputField";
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

interface NewMedicineRow {
  key: string;
  medicineId: string;
  quantity: string;
}

let newMedicineRowCounter = 0;
const createNewMedicineRow = (): NewMedicineRow => ({
  key: `new-${++newMedicineRowCounter}`,
  medicineId: "",
  quantity: "1",
});

interface Props {
  shopId: number;
  orderId: string;
}

const OrderEditForm = ({ shopId, orderId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [quantities, setQuantities] = useState<Record<number, string>>({});
  const [removedMedicineIds, setRemovedMedicineIds] = useState<Set<number>>(new Set());
  const [newMedicines, setNewMedicines] = useState<NewMedicineRow[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const { data: order, isLoading, isError } = useQuery({
    queryKey: orderQueryKey(shopId, orderId),
    queryFn: () => fetchOrder(shopId, orderId),
  });

  useEffect(() => {
    if (order && order.status !== ORDER_STATUS.DRAFT) {
      router.replace(ORDER_ROUTES.DETAILS(shopId, orderId));
    }
  }, [order, router, shopId, orderId]);

  const { data: medicines, isLoading: isLoadingMedicines } = useQuery({
    queryKey: MEDICINES_QUERY_KEY,
    queryFn: fetchMedicines,
    staleTime: MEDICINES_STALE_TIME,
  });

  useEffect(() => {
    if (!order) return;
    setQuantities(
      Object.fromEntries(order.cartItems.map((item) => [item.medicine.id, String(item.quantity)]))
    );
  }, [order]);

  const existingMedicineIds = new Set(
    (order?.cartItems ?? [])
      .map((item) => item.medicine.id)
      .filter((id) => !removedMedicineIds.has(id))
  );

  const medicineOptionsFor = (currentValue: string) =>
    (medicines ?? [])
      .filter(
        (medicine) =>
          !existingMedicineIds.has(medicine.id) &&
          (String(medicine.id) === currentValue ||
            !newMedicines.some((row) => row.medicineId === String(medicine.id)))
      )
      .map((medicine) => ({
        value: String(medicine.id),
        label: `${medicine.name} ${medicine.power}mg - ${medicine.company}`,
      }));

  const handleAddMedicineRow = () => {
    setNewMedicines((prev) => [...prev, createNewMedicineRow()]);
  };

  const handleRemoveMedicineRow = (key: string) => {
    setNewMedicines((prev) => prev.filter((row) => row.key !== key));
  };

  const handleRemoveExistingItem = (medicineId: number) => {
    setRemovedMedicineIds((prev) => new Set(prev).add(medicineId));
  };

  const handleNewMedicineChange = (
    key: string,
    field: "medicineId" | "quantity",
    value: string
  ) => {
    setNewMedicines((prev) =>
      prev.map((row) => (row.key === key ? { ...row, [field]: value } : row))
    );
  };

  const { mutateAsync: saveItems } = useMutation({
    mutationFn: (medicines: UpdateOrderItemInput[]) =>
      updateOrderItems(shopId, orderId, medicines),
  });

  const { mutateAsync: clearItems } = useMutation({
    mutationFn: () => clearOrderItems(shopId, orderId),
  });

  const refreshOrderQueries = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: orderQueryKey(shopId, orderId),
        refetchType: "all",
      }),
      queryClient.invalidateQueries({
        queryKey: ordersQueryKey(shopId),
        refetchType: "all",
      }),
    ]);

  const handleClearItems = async () => {
    const result = await Swal.fire({
      title: ORDER_MESSAGES.CLEAR_ITEMS.CONFIRM_TITLE,
      text: ORDER_MESSAGES.CLEAR_ITEMS.CONFIRM_TEXT,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, clear all",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      setIsClearing(true);
      await clearItems();
      await refreshOrderQueries();
      setQuantities({});
      setRemovedMedicineIds(new Set());
      setNewMedicines([]);
      toast.success(ORDER_MESSAGES.CLEAR_ITEMS.SUCCESS);
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.CLEAR_ITEMS.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setIsClearing(false);
    }
  };

  const handleCancel = () => {
    router.push(ORDER_ROUTES.DETAILS(shopId, orderId));
  };

  const handleSave = async () => {
    if (!order) return;

    if (newMedicines.some((row) => !row.medicineId || Number(row.quantity) <= 0)) {
      toast.error("Please select a medicine and a valid quantity for each new row.");
      return;
    }

    const medicines: UpdateOrderItemInput[] = [
      ...order.cartItems
        .filter((item) => !removedMedicineIds.has(item.medicine.id))
        .map((item) => ({
          medicineId: item.medicine.id,
          quantity: Number(quantities[item.medicine.id]) || 0,
        })),
      ...newMedicines.map((row) => ({
        medicineId: Number(row.medicineId),
        quantity: Number(row.quantity),
      })),
    ];

    try {
      setIsSaving(true);
      await saveItems(medicines);
      await refreshOrderQueries();
      toast.success(ORDER_MESSAGES.UPDATE.SUCCESS);
      router.push(ORDER_ROUTES.DETAILS(shopId, orderId));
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
      title="Edit Order"
      action={
        <Button variant="outline" asChild>
          <Link href={ORDER_ROUTES.DETAILS(shopId, orderId)}>
            <ArrowLeft className="h-4 w-4" />
            Back to Order
          </Link>
        </Button>
      }
    >
      {isLoading && <p>Loading order details...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load order details. Please try again later." />
      )}

      {!isLoading && !isError && !order && <SectionErrorMessage message="Order not found." />}

      {!isLoading && !isError && order && order.status === ORDER_STATUS.DRAFT && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-semibold">{order.title}</h2>
          </div>

          {order.cartItems.length > 0 && (
            <div className="flex justify-end">
              <Button
                type="button"
                variant="outline"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={handleClearItems}
                disabled={isClearing}
              >
                <Trash2 className="h-4 w-4" />
                {isClearing ? "Clearing..." : "Clear All Items"}
              </Button>
            </div>
          )}

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Power</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Last Updated By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.cartItems
                .filter((item) => !removedMedicineIds.has(item.medicine.id))
                .map((item) => (
                  <TableRow key={item.medicine.id}>
                    <TableCell>{item.medicine.name}</TableCell>
                    <TableCell>{item.medicine.company}</TableCell>
                    <TableCell>{item.medicine.power}</TableCell>
                    <TableCell>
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
                    </TableCell>
                    <TableCell>{item.lastUpdatedBy}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => handleRemoveExistingItem(item.medicine.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          <div className="space-y-3">
            {newMedicines.map((row) => (
              <div key={row.key} className="flex items-start gap-2">
                <div className="flex-1">
                  <SearchableSelectField
                    label="Medicine"
                    required
                    value={row.medicineId}
                    onChange={(value) => handleNewMedicineChange(row.key, "medicineId", value)}
                    options={medicineOptionsFor(row.medicineId)}
                    placeholder={isLoadingMedicines ? "Loading medicines..." : "Select medicine"}
                    searchPlaceholder="Search medicines..."
                    disabled={isLoadingMedicines}
                  />
                </div>

                <div className="w-32">
                  <InputField
                    title="Quantity"
                    required
                    inputProps={{
                      type: "number",
                      min: 1,
                      placeholder: "Qty",
                      value: row.quantity,
                      onChange: (e) => handleNewMedicineChange(row.key, "quantity", e.target.value),
                    }}
                  />
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="mt-7"
                  onClick={() => handleRemoveMedicineRow(row.key)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}

            <Button type="button" variant="outline" onClick={handleAddMedicineRow}>
              <Plus className="h-4 w-4" />
              Add Medicine
            </Button>
          </div>

          <div className="flex justify-end gap-2 border-t pt-4">
            <Button variant="outline" onClick={handleCancel} disabled={isSaving}>
              <X className="h-4 w-4" />
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              <Save className="h-4 w-4" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      )}
    </PageCard>
  );
};

export default OrderEditForm;
