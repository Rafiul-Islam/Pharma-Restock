"use client";

import { z } from "zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { isAxiosError } from "@/lib/http-client";
import { medicineCompanySchema } from "@/app/validationSchema";
import {
  MEDICINE_COMPANY_MESSAGES,
  MEDICINE_COMPANY_ROUTES,
} from "@/constants/medicineCompany";
import {
  fetchMedicineCompanies,
  MEDICINE_COMPANIES_QUERY_KEY,
  updateMedicineCompany,
} from "@/lib/medicineCompanyApi";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";

interface Props {
  medicineCompanyId: number;
}

type FormData = z.infer<typeof medicineCompanySchema>;

const EditMedicineCompanyForm = ({ medicineCompanyId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setProcessing] = useState(false);

  const {
    data: company,
    isLoading,
    isError,
  } = useQuery({
    queryKey: MEDICINE_COMPANIES_QUERY_KEY,
    queryFn: fetchMedicineCompanies,
    select: (companies) => companies.find((item) => item.id === medicineCompanyId),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(medicineCompanySchema),
    defaultValues: {
      name: "",
      email: "",
      website: "",
      phoneNumber: "",
      officeAddress: "",
    },
  });

  useEffect(() => {
    if (company) {
      reset({
        name: company.name,
        email: company.email,
        website: company.website,
        phoneNumber: company.phoneNumber,
        officeAddress: company.officeAddress,
      });
    }
  }, [company, reset]);

  const { mutateAsync } = useMutation({
    mutationFn: (data: FormData) => updateMedicineCompany(medicineCompanyId, data),
  });

  const handleUpdateCompany = async (data: FormData) => {
    try {
      setProcessing(true);
      await mutateAsync(data);
      await queryClient.invalidateQueries({ queryKey: MEDICINE_COMPANIES_QUERY_KEY });
      toast.success(MEDICINE_COMPANY_MESSAGES.UPDATE.SUCCESS);
      router.push(MEDICINE_COMPANY_ROUTES.LIST);
    } catch (error: unknown) {
      let message = MEDICINE_COMPANY_MESSAGES.UPDATE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <PageCard title="Edit Medicine Company" description="Update the company's information">
      {isLoading && <p>Loading medicine company...</p>}
      {isError && (
        <SectionErrorMessage message="Failed to load medicine company. Please try again later." />
      )}
      {!isLoading && !isError && !company && <SectionErrorMessage message="Medicine company not found." />}

      {!isLoading && !isError && company && (
        <form onSubmit={handleSubmit(handleUpdateCompany)}>
          <InputField
            title="Name"
            required
            inputProps={{
              ...register("name"),
              type: "text",
              placeholder: "Enter company name",
            }}
            error={errors.name}
          />

          <InputField
            title="Email"
            required
            inputProps={{
              ...register("email"),
              type: "email",
              placeholder: "Enter company email",
            }}
            error={errors.email}
          />

          <InputField
            title="Website"
            required
            inputProps={{
              ...register("website"),
              type: "text",
              placeholder: "https://www.example.com",
            }}
            error={errors.website}
          />

          <InputField
            title="Phone Number"
            required
            inputProps={{
              ...register("phoneNumber"),
              type: "text",
              placeholder: "01XXXXXXXXX",
            }}
            error={errors.phoneNumber}
          />

          <InputField
            title="Office Address"
            required
            inputProps={{
              ...register("officeAddress"),
              type: "text",
              placeholder: "Enter office address",
            }}
            error={errors.officeAddress}
          />

          <div className="flex justify-end gap-2 mt-5">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(MEDICINE_COMPANY_ROUTES.LIST)}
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

export default EditMedicineCompanyForm;
