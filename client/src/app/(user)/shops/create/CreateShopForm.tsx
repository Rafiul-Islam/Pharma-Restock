"use client";

import { z } from "zod";
import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { allDistricts, upazilasOf } from "@bangladeshi/bangladesh-address";
import httpClient, { isAxiosError } from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Shop, ShopCreateRequest } from "@/types/shop";
import { shopCreateSchema } from "@/app/validationSchema";
import { SHOP_API_ENDPOINTS, SHOP_MESSAGES, USER_ROUTES } from "@/constants/user";
import { Button } from "@/components/ui/button";
import InputField from "@/components/InputField";
import TextareaField from "@/components/TextAreaField";
import { DropdownField } from "@/components/DropdownField";

type FormData = z.infer<typeof shopCreateSchema>;

const DISTRICT_OPTIONS = allDistricts().map((district) => ({
  value: district,
  label: district,
}));

const createShop = async (data: ShopCreateRequest): Promise<Shop> => {
  const { data: response } = await httpClient.post<ApiResponse<Shop>>(
    SHOP_API_ENDPOINTS.CREATE,
    data
  );
  return response.payload;
};

const CreateShopForm = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setProcessing] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(shopCreateSchema),
    defaultValues: {
      name: "",
      area: "",
      city: "",
      district: "",
      address: "",
    },
  });

  const selectedDistrict = watch("district");

  const cityOptions = useMemo(() => {
    if (!selectedDistrict) return [];
    return upazilasOf(selectedDistrict).map((upazila) => ({
      value: upazila.upazila,
      label: upazila.upazila,
    }));
  }, [selectedDistrict]);

  const { mutateAsync } = useMutation({
    mutationFn: createShop,
  });

  const handleCreateShop = async (data: FormData) => {
    try {
      setProcessing(true);
      await mutateAsync(data);
      await queryClient.invalidateQueries({ queryKey: ["shops"] });
      toast.success(SHOP_MESSAGES.CREATE.SUCCESS);
      router.push(USER_ROUTES.DASHBOARD);
    } catch (error: unknown) {
      let message = SHOP_MESSAGES.CREATE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleCreateShop)}>
      <InputField
        title="Shop Name"
        required
        inputProps={{
          ...register("name"),
          type: "text",
          placeholder: "Enter shop name",
        }}
        error={errors.name}
      />

      <Controller
        name="district"
        control={control}
        render={({ field }) => (
          <DropdownField
            label="District"
            required
            options={DISTRICT_OPTIONS}
            value={field.value}
            onBlur={field.onBlur}
            onChange={(value) => {
              field.onChange(value);
              setValue("city", "");
            }}
            placeholder="Select district"
            error={errors.district}
          />
        )}
      />

      <Controller
        name="city"
        control={control}
        render={({ field }) => (
          <DropdownField
            label="City"
            required
            options={cityOptions}
            value={field.value}
            onBlur={field.onBlur}
            onChange={field.onChange}
            placeholder={selectedDistrict ? "Select city" : "Select district first"}
            disabled={!selectedDistrict}
            error={errors.city}
          />
        )}
      />

      <InputField
        title="Area"
        required
        inputProps={{
          ...register("area"),
          type: "text",
          placeholder: "Enter area",
        }}
        error={errors.area}
      />

      <TextareaField
        title="Address"
        required
        textareaProps={{
          ...register("address"),
          placeholder: "Enter full address",
          rows: 3,
        }}
        error={errors.address}
      />

      <div className="flex justify-end gap-2 mt-5">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push(USER_ROUTES.DASHBOARD)}
          disabled={isProcessing}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isProcessing}>
          {isProcessing ? "Creating..." : "Create Store"}
        </Button>
      </div>
    </form>
  );
};

export default CreateShopForm;
