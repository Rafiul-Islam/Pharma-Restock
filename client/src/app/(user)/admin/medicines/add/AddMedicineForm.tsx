"use client";

import { z } from "zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { isAxiosError } from "@/lib/http-client";
import { medicineWithCompanySchema } from "@/app/validationSchema";
import { MEDICINE_MESSAGES, MEDICINE_ROUTES } from "@/constants/medicine";
import {
  addMedicine,
  fetchMedicineCompanies,
  MEDICINE_COMPANIES_QUERY_KEY,
  MEDICINE_COMPANIES_STALE_TIME,
  MEDICINES_QUERY_KEY,
} from "@/lib/medicineApi";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import { DropdownField } from "@/components/DropdownField";
import PageCard from "@/components/PageCard";

type FormData = z.infer<typeof medicineWithCompanySchema>;

const AddMedicineForm = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setProcessing] = useState(false);

  const { data: companies, isLoading: isLoadingCompanies } = useQuery({
    queryKey: MEDICINE_COMPANIES_QUERY_KEY,
    queryFn: fetchMedicineCompanies,
    staleTime: MEDICINE_COMPANIES_STALE_TIME,
  });

  const companyOptions = (companies ?? []).map((company) => ({
    value: String(company.id),
    label: company.name,
  }));

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(medicineWithCompanySchema),
    defaultValues: {
      name: "",
      power: undefined,
      companyId: "",
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: (data: FormData) =>
      addMedicine({ ...data, companyId: Number(data.companyId) }),
  });

  const handleAddMedicine = async (data: FormData) => {
    try {
      setProcessing(true);
      await mutateAsync(data);
      await queryClient.invalidateQueries({
        queryKey: MEDICINES_QUERY_KEY,
        refetchType: "all",
      });
      toast.success(MEDICINE_MESSAGES.ADD.SUCCESS);
      reset();
      router.push(MEDICINE_ROUTES.LIST);
    } catch (error: unknown) {
      let message = MEDICINE_MESSAGES.ADD.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <PageCard title="Add Medicine" description="Register a new medicine">
      <form onSubmit={handleSubmit(handleAddMedicine)}>
        <InputField
          title="Name"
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

        <Controller
          name="companyId"
          control={control}
          render={({ field }) => (
            <DropdownField
              label="Company"
              required
              options={companyOptions}
              value={field.value}
              onBlur={field.onBlur}
              onChange={field.onChange}
              placeholder={isLoadingCompanies ? "Loading companies..." : "Select company"}
              disabled={isLoadingCompanies}
              error={errors.companyId}
            />
          )}
        />

        <div className="flex justify-end gap-2 mt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push(MEDICINE_ROUTES.LIST)}
            disabled={isProcessing}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isProcessing}>
            {isProcessing ? "Adding..." : "Add Medicine"}
          </Button>
        </div>
      </form>
    </PageCard>
  );
};

export default AddMedicineForm;
