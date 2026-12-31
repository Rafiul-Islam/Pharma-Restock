"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import {
  deleteMedicine,
  fetchMedicines,
  MEDICINES_QUERY_KEY,
  MEDICINES_STALE_TIME,
} from "@/lib/medicineApi";
import { MEDICINE_MESSAGES, MEDICINE_ROUTES } from "@/constants/medicine";
import { Medicine } from "@/types/medicine";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const AdminMedicinesClient = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [viewMedicine, setViewMedicine] = useState<Medicine | null>(null);

  const {
    data: medicines,
    isLoading,
    isError,
  } = useQuery({
    queryKey: MEDICINES_QUERY_KEY,
    queryFn: fetchMedicines,
    staleTime: MEDICINES_STALE_TIME,
  });

  const filteredMedicines = useMemo(() => {
    if (!medicines) return medicines;

    const normalizedSearch = search.trim().toLowerCase();
    if (!normalizedSearch) return medicines;

    return medicines.filter((medicine) =>
      [medicine.name, medicine.company].some((field) =>
        field?.toLowerCase().includes(normalizedSearch)
      )
    );
  }, [medicines, search]);

  const { mutateAsync: remove } = useMutation({
    mutationFn: (medicineId: number) => deleteMedicine(medicineId),
  });

  const handleDelete = async (medicineId: number, medicineName: string) => {
    const result = await Swal.fire({
      title: MEDICINE_MESSAGES.DELETE.CONFIRM_TITLE,
      text: `${MEDICINE_MESSAGES.DELETE.CONFIRM_TEXT} (${medicineName})`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      await remove(medicineId);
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

  return (
    <PageCard
      title="Medicine"
      description="All medicines registered in the system."
      action={
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or company..."
              className="pl-9"
            />
          </div>
          <Button asChild>
            <Link href={MEDICINE_ROUTES.ADD}>
              <Plus className="h-4 w-4" />
              Add Medicine
            </Link>
          </Button>
        </div>
      }
    >
      {isLoading && <p>Loading medicines...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load medicines. Please try again later." />
      )}

      {!isLoading && !isError && filteredMedicines?.length === 0 && (
        <p className="text-sm text-muted-foreground">No medicines found.</p>
      )}

      {!isLoading && !isError && filteredMedicines && filteredMedicines.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">SL</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMedicines.map((medicine, index) => (
              <TableRow key={medicine.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell className="font-medium">{medicine.name}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => setViewMedicine(medicine)}>
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={MEDICINE_ROUTES.EDIT(medicine.id)}>
                        <Pencil className="h-4 w-4" />
                        Edit
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => handleDelete(medicine.id, medicine.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog open={!!viewMedicine} onOpenChange={(open) => !open && setViewMedicine(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewMedicine?.name}</DialogTitle>
          </DialogHeader>
          {viewMedicine && (
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Power/Strength</p>
                <p className="text-sm">{viewMedicine.power}mg</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Company</p>
                <p className="text-sm">{viewMedicine.company}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </PageCard>
  );
};

export default AdminMedicinesClient;
