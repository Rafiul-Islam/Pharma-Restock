"use client";

import { z } from "zod";
import { useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Plus, Trash2 } from "lucide-react";
import { isAxiosError } from "@/lib/http-client";
import { orderAddSchema, orderMedicinesSchema } from "@/app/validationSchema";
import { ORDER_MESSAGES, ORDER_ROUTES } from "@/constants/order";
import { addOrder, ordersQueryKey, updateOrderItems } from "@/lib/orderApi";
import { MEDICINES_QUERY_KEY, MEDICINES_STALE_TIME, fetchMedicines } from "@/lib/medicineApi";
import { USER_ROUTES } from "@/constants/user";
import { Order } from "@/types/order";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import SearchableSelectField from "@/components/SearchableSelectField";
import PageCard from "@/components/PageCard";

interface Props {
  shopId: number;
}

type OrderNameFormData = z.infer<typeof orderAddSchema>;
type MedicinesFormData = z.infer<typeof orderMedicinesSchema>;

const AddOrderForm = ({ shopId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isSavingName, setSavingName] = useState(false);
  const [isSubmittingMedicines, setSubmittingMedicines] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const {
    register: registerName,
    handleSubmit: handleSubmitName,
    formState: { errors: nameErrors },
  } = useForm<OrderNameFormData>({
    resolver: zodResolver(orderAddSchema),
    defaultValues: {
      title: "",
    },
  });

  const { mutateAsync: createOrder } = useMutation({
    mutationFn: (data: OrderNameFormData) => addOrder(shopId, data.title),
  });

  const handleSaveOrderName = async (data: OrderNameFormData) => {
    try {
      setSavingName(true);
      const order = await createOrder(data);
      await queryClient.invalidateQueries({ queryKey: ordersQueryKey(shopId) });
      toast.success(ORDER_MESSAGES.ADD.SUCCESS);
      setCreatedOrder(order);
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.ADD.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setSavingName(false);
    }
  };

  const { data: medicines, isLoading: isLoadingMedicines } = useQuery({
    queryKey: MEDICINES_QUERY_KEY,
    queryFn: fetchMedicines,
    staleTime: MEDICINES_STALE_TIME,
    enabled: !!createdOrder,
  });

  const medicineOptions = (medicines ?? []).map((medicine) => ({
    value: String(medicine.id),
    label: `${medicine.name} ${medicine.power}mg - ${medicine.company}`,
  }));

  const {
    control,
    register: registerMedicines,
    handleSubmit: handleSubmitMedicines,
    formState: { errors: medicinesErrors },
  } = useForm<MedicinesFormData>({
    resolver: zodResolver(orderMedicinesSchema),
    defaultValues: {
      medicines: [{ medicineId: "", quantity: 1 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "medicines",
  });

  const { mutateAsync: saveMedicines } = useMutation({
    mutationFn: (data: MedicinesFormData) =>
      updateOrderItems(
        shopId,
        createdOrder!.id,
        data.medicines.map((item) => ({
          medicineId: Number(item.medicineId),
          quantity: item.quantity,
        }))
      ),
  });

  const handleSaveMedicines = async (data: MedicinesFormData) => {
    try {
      setSubmittingMedicines(true);
      await saveMedicines(data);
      await queryClient.invalidateQueries({ queryKey: ordersQueryKey(shopId) });
      toast.success(ORDER_MESSAGES.UPDATE.SUCCESS);
      router.push(ORDER_ROUTES.DETAILS(shopId, createdOrder!.id));
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.UPDATE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setSubmittingMedicines(false);
    }
  };

  if (!createdOrder) {
    return (
      <PageCard title="Add Order" description="Create a new restock order for this shop">
        <form onSubmit={handleSubmitName(handleSaveOrderName)}>
          <InputField
            title="Order Name"
            required
            inputProps={{
              ...registerName("title"),
              type: "text",
              placeholder: "Enter order name",
            }}
            error={nameErrors.title}
          />

          <div className="flex justify-end gap-2 mt-5">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(USER_ROUTES.SHOP_DETAILS(shopId))}
              disabled={isSavingName}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSavingName}>
              {isSavingName ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </PageCard>
    );
  }

  return (
    <PageCard title={createdOrder.title} description="Add medicines to this order">
      <form onSubmit={handleSubmitMedicines(handleSaveMedicines)}>
        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="flex items-start gap-2">
              <div className="flex-1">
                <Controller
                  name={`medicines.${index}.medicineId`}
                  control={control}
                  render={({ field: controllerField }) => (
                    <SearchableSelectField
                      label="Medicine"
                      required
                      options={medicineOptions}
                      value={controllerField.value}
                      onBlur={controllerField.onBlur}
                      onChange={controllerField.onChange}
                      placeholder={isLoadingMedicines ? "Loading medicines..." : "Select medicine"}
                      searchPlaceholder="Search medicines..."
                      disabled={isLoadingMedicines}
                      error={medicinesErrors.medicines?.[index]?.medicineId}
                    />
                  )}
                />
              </div>

              <div className="w-32">
                <InputField
                  title="Quantity"
                  required
                  inputProps={{
                    ...registerMedicines(`medicines.${index}.quantity`, { valueAsNumber: true }),
                    type: "number",
                    min: 1,
                    placeholder: "Qty",
                  }}
                  error={medicinesErrors.medicines?.[index]?.quantity}
                />
              </div>

              <Button
                type="button"
                variant="outline"
                size="icon"
                className="mt-7"
                onClick={() => remove(index)}
                disabled={fields.length === 1}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <Button
          type="button"
          variant="outline"
          className="mt-2"
          onClick={() => append({ medicineId: "", quantity: 1 })}
        >
          <Plus className="h-4 w-4" />
          Add Medicine
        </Button>

        <div className="flex justify-end gap-2 mt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push(ORDER_ROUTES.DETAILS(shopId, createdOrder.id))}
            disabled={isSubmittingMedicines}
          >
            Skip for now
          </Button>
          <Button type="submit" disabled={isSubmittingMedicines}>
            {isSubmittingMedicines ? "Saving..." : "Save Medicines"}
          </Button>
        </div>
      </form>
    </PageCard>
  );
};

export default AddOrderForm;
