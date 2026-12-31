"use client";

import { z } from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { Building2 } from "lucide-react";
import { isAxiosError } from "@/lib/http-client";
import { representativeAddSchema } from "@/app/validationSchema";
import { REPRESENTATIVE_MESSAGES } from "@/constants/representative";
import { addRepresentative, representativesQueryKey } from "@/lib/representativeApi";
import { MedicineCompany } from "@/types/medicineCompany";
import { Representative } from "@/types/representative";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";

interface Props {
  shopId: number;
  company: MedicineCompany;
  representative?: Representative;
}

type FormData = z.infer<typeof representativeAddSchema>;

const RepresentativeCard = ({ shopId, company, representative }: Props) => {
  const queryClient = useQueryClient();
  const [isProcessing, setProcessing] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(representativeAddSchema),
    defaultValues: {
      name: representative?.name ?? "",
      email: representative?.email ?? "",
      phone: representative?.phone ?? "",
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: (data: FormData) => addRepresentative(shopId, company.id, data),
  });

  const handleSave = async (data: FormData) => {
    try {
      setProcessing(true);
      await mutateAsync(data);
      await queryClient.invalidateQueries({
        queryKey: representativesQueryKey(shopId),
        refetchType: "all",
      });
      toast.success(REPRESENTATIVE_MESSAGES.ADD.SUCCESS);
    } catch (error: unknown) {
      let message = REPRESENTATIVE_MESSAGES.ADD.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="rounded-lg border p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <Building2 className="h-4 w-4 text-primary" />
          </div>
          <p className="font-medium">{company.name}</p>
        </div>
        {representative && <Badge variant="secondary">Saved</Badge>}
      </div>

      <form onSubmit={handleSubmit(handleSave)}>
        <InputField
          title="Name"
          required
          inputProps={{
            ...register("name"),
            type: "text",
            placeholder: "Representative name",
          }}
          error={errors.name}
        />

        <InputField
          title="Email"
          required
          inputProps={{
            ...register("email"),
            type: "email",
            placeholder: "Representative email",
          }}
          error={errors.email}
        />

        <InputField
          title="Phone"
          required
          inputProps={{
            ...register("phone"),
            type: "text",
            placeholder: "Representative phone number",
          }}
          error={errors.phone}
        />

        <div className="flex justify-end">
          <Button type="submit" size="sm" disabled={isProcessing}>
            {isProcessing ? "Saving..." : representative ? "Update" : "Save"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default RepresentativeCard;
