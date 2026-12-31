"use client";

import { z } from "zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { isAxiosError } from "@/lib/http-client";
import { medicineWithCompanySchema } from "@/app/validationSchema";
import { MEDICINE_MESSAGES, MEDICINE_ROUTES } from "@/constants/medicine";
import {
  fetchMedicineCompanies,
  fetchMedicines,
  MEDICINE_COMPANIES_QUERY_KEY,
  MEDICINE_COMPANIES_STALE_TIME,
  MEDICINES_QUERY_KEY,
  MEDICINES_STALE_TIME,
  updateMedicine,
} from "@/lib/medicineApi";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import { DropdownField } from "@/components/DropdownField";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";

interface Props {
  medicineId: number;
}

type FormData = z.infer<typeof medicineWithCompanySchema>;

const EditMedicineForm = ({ medicineId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setProcessing] = useState(false);

  const {
    data: medicine,
    isLoading,
    isError,
  } = useQuery({
    queryKey: MEDICINES_QUERY_KEY,
    queryFn: fetchMedicines,
    staleTime: MEDICINES_STALE_TIME,
    select: (medicines) => medicines.find((item) => item.id === medicineId),
  });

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

  useEffect(() => {
    if (medicine) {
      reset({
        name: medicine.name,
        power: medicine.power,
        companyId: String(medicine.companyId),
      });
    }
  }, [medicine, reset]);

  const { mutateAsync } = useMutation({
    mutationFn: (data: FormData) =>
      updateMedicine(medicineId, { ...data, companyId: Number(data.companyId) }),
  });

  const handleUpdateMedicine = async (data: FormData) => {
    try {
      setProcessing(true);
      await mutateAsync(data);
      await queryClient.invalidateQueries({ queryKey: MEDICINES_QUERY_KEY });
      toast.success(MEDICINE_MESSAGES.UPDATE.SUCCESS);
      router.push(MEDICINE_ROUTES.LIST);
    } catch (error: unknown) {
      let message = MEDICINE_MESSAGES.UPDATE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <PageCard title="Edit Medicine" description="Update the medicine's information">
      {isLoading && <p>Loading medicine...</p>}
      {isError && (
        <SectionErrorMessage message="Failed to load medicine. Please try again later." />
      )}
      {!isLoading && !isError && !medicine && <SectionErrorMessage message="Medicine not found." />}

      {!isLoading && !isError && medicine && (
        <form onSubmit={handleSubmit(handleUpdateMedicine)}>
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
                key={isLoadingCompanies || isLoading ? "loading" : `loaded-${field.value}`}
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
              {isProcessing ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      )}
    </PageCard>
  );
};

export default EditMedicineForm;
