"use client";

import { z } from "zod";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { medicineSchema } from "@/app/validationSchema";
import { MEDICINE_MESSAGES } from "@/constants/medicine";
import {
  addMedicine,
  deleteMedicine,
  fetchMedicines,
  MEDICINES_QUERY_KEY,
  MEDICINES_STALE_TIME,
  updateMedicine,
} from "@/lib/medicineApi";
import { Medicine } from "@/types/medicine";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";

interface Props {
  companyId: number;
}

type FormData = z.infer<typeof medicineSchema>;

const CompanyMedicinesSection = ({ companyId }: Props) => {
  const queryClient = useQueryClient();
  const [isAdding, setAdding] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [isProcessing, setProcessing] = useState(false);

  const { data: medicines, isLoading, isError } = useQuery({
    queryKey: MEDICINES_QUERY_KEY,
    queryFn: fetchMedicines,
    staleTime: MEDICINES_STALE_TIME,
  });

  const companyMedicines = useMemo(
    () => (medicines ?? []).filter((medicine) => medicine.companyId === companyId),
    [medicines, companyId]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(medicineSchema),
    defaultValues: { name: "", power: undefined },
  });

  useEffect(() => {
    if (editingMedicine) {
      reset({ name: editingMedicine.name, power: editingMedicine.power });
    } else {
      reset({ name: "", power: undefined });
    }
  }, [editingMedicine, reset]);

  const { mutateAsync: create } = useMutation({
    mutationFn: (data: FormData) => addMedicine({ ...data, companyId }),
  });

  const { mutateAsync: update } = useMutation({
    mutationFn: (data: FormData) =>
      updateMedicine(editingMedicine!.id, { ...data, companyId }),
  });

  const { mutateAsync: remove } = useMutation({
    mutationFn: (medicineId: number) => deleteMedicine(medicineId),
  });

  const closeForm = () => {
    setAdding(false);
    setEditingMedicine(null);
  };

  const handleSave = async (data: FormData) => {
    try {
      setProcessing(true);
      if (editingMedicine) {
        await update(data);
        toast.success(MEDICINE_MESSAGES.UPDATE.SUCCESS);
      } else {
        await create(data);
        toast.success(MEDICINE_MESSAGES.ADD.SUCCESS);
      }
      await queryClient.invalidateQueries({ queryKey: MEDICINES_QUERY_KEY });
      closeForm();
    } catch (error: unknown) {
      let message = editingMedicine
        ? MEDICINE_MESSAGES.UPDATE.FAILURE
        : MEDICINE_MESSAGES.ADD.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  const handleDelete = async (medicine: Medicine) => {
    const result = await Swal.fire({
      title: MEDICINE_MESSAGES.DELETE.CONFIRM_TITLE,
      text: `${MEDICINE_MESSAGES.DELETE.CONFIRM_TEXT} (${medicine.name})`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      await remove(medicine.id);
      await queryClient.invalidateQueries({ queryKey: MEDICINES_QUERY_KEY });
      toast.success(MEDICINE_MESSAGES.DELETE.SUCCESS);
    } catch (error: unknown) {
      let message = MEDICINE_MESSAGES.DELETE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    }
  };

  const isFormOpen = isAdding || !!editingMedicine;

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">Medicines</p>
        {!isFormOpen && (
          <Button type="button" size="sm" variant="outline" onClick={() => setAdding(true)}>
            <Plus className="h-4 w-4" />
            Add Medicine
          </Button>
        )}
      </div>

      {isFormOpen && (
        <form onSubmit={handleSubmit(handleSave)} className="mt-2 rounded-lg border p-3">
          <InputField
            title="Medicine Name"
            required
            inputProps={{
              ...register("name"),
              type: "text",
              placeholder: "Enter medicine name",
            }}
            error={errors.name}
          />
          <InputField
            title="Power/Strength (mg)"
            required
            inputProps={{
              ...register("power", { valueAsNumber: true }),
              type: "number",
              placeholder: "Enter power/strength",
            }}
            error={errors.power}
          />
          <div className="flex justify-end gap-2 mt-2">
            <Button type="button" variant="outline" size="sm" onClick={closeForm} disabled={isProcessing}>
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={isProcessing}>
              {isProcessing ? "Saving..." : editingMedicine ? "Save Changes" : "Add Medicine"}
            </Button>
          </div>
        </form>
      )}

      {isLoading && <p className="mt-2 text-sm text-muted-foreground">Loading medicines...</p>}
      {isError && (
        <p className="mt-2 text-sm text-destructive">Failed to load medicines. Please try again later.</p>
      )}

      {!isLoading && !isError && companyMedicines.length === 0 && !isFormOpen && (
        <p className="mt-2 text-sm text-muted-foreground">No medicines added for this company yet.</p>
      )}

      {!isLoading && !isError && companyMedicines.length > 0 && (
        <ul className="mt-2 divide-y rounded-lg border">
          {companyMedicines.map((medicine) => (
            <li key={medicine.id} className="flex items-center justify-between px-3 py-2">
              <div>
                <p className="text-sm font-medium">{medicine.name}</p>
                <p className="text-sm text-muted-foreground">{medicine.power}mg</p>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setAdding(false);
                    setEditingMedicine(medicine);
                  }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => handleDelete(medicine)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CompanyMedicinesSection;
