"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import {
  deleteMedicineCompany,
  fetchMedicineCompanies,
  MEDICINE_COMPANIES_QUERY_KEY,
} from "@/lib/medicineCompanyApi";
import { MEDICINE_COMPANY_MESSAGES, MEDICINE_COMPANY_ROUTES } from "@/constants/medicineCompany";
import { MedicineCompany } from "@/types/medicineCompany";
import CompanyMedicinesSection from "@/app/(user)/admin/medicine-companies/CompanyMedicinesSection";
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

const AdminMedicineCompaniesClient = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [viewCompany, setViewCompany] = useState<MedicineCompany | null>(null);

  const {
    data: companies,
    isLoading,
    isError,
  } = useQuery({
    queryKey: MEDICINE_COMPANIES_QUERY_KEY,
    queryFn: fetchMedicineCompanies,
  });

  const filteredCompanies = useMemo(() => {
    if (!companies) return companies;

    const normalizedSearch = search.trim().toLowerCase();
    if (!normalizedSearch) return companies;

    return companies.filter((company) =>
      [company.name, company.email, company.officeAddress].some((field) =>
        field?.toLowerCase().includes(normalizedSearch)
      )
    );
  }, [companies, search]);

  const { mutateAsync: remove } = useMutation({
    mutationFn: (medicineCompanyId: number) => deleteMedicineCompany(medicineCompanyId),
  });

  const handleDelete = async (companyId: number, companyName: string) => {
    const result = await Swal.fire({
      title: MEDICINE_COMPANY_MESSAGES.DELETE.CONFIRM_TITLE,
      text: `${MEDICINE_COMPANY_MESSAGES.DELETE.CONFIRM_TEXT} (${companyName})`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    try {
      await remove(companyId);
      await queryClient.invalidateQueries({ queryKey: MEDICINE_COMPANIES_QUERY_KEY });
      toast.success(MEDICINE_COMPANY_MESSAGES.DELETE.SUCCESS);
    } catch (error: unknown) {
      let message = MEDICINE_COMPANY_MESSAGES.DELETE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    }
  };

  return (
    <PageCard
      title="Medicine Company"
      description="All pharmaceutical companies registered in the system."
      action={
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email or address..."
              className="pl-9"
            />
          </div>
          <Button asChild>
            <Link href={MEDICINE_COMPANY_ROUTES.ADD}>
              <Plus className="h-4 w-4" />
              Add Company
            </Link>
          </Button>
        </div>
      }
    >
      {isLoading && <p>Loading medicine companies...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load medicine companies. Please try again later." />
      )}

      {!isLoading && !isError && filteredCompanies?.length === 0 && (
        <p className="text-sm text-muted-foreground">No medicine companies found.</p>
      )}

      {!isLoading && !isError && filteredCompanies && filteredCompanies.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">SL</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCompanies.map((company, index) => (
              <TableRow key={company.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell className="font-medium">{company.name}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => setViewCompany(company)}>
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={MEDICINE_COMPANY_ROUTES.EDIT(company.id)}>
                        <Pencil className="h-4 w-4" />
                        Edit
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => handleDelete(company.id, company.name)}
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

      <Dialog open={!!viewCompany} onOpenChange={(open) => !open && setViewCompany(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{viewCompany?.name}</DialogTitle>
          </DialogHeader>
          {viewCompany && (
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Email</p>
                <p className="text-sm">{viewCompany.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
                <p className="text-sm">{viewCompany.phoneNumber}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Website</p>
                <a
                  href={viewCompany.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  {viewCompany.website}
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Office Address</p>
                <p className="text-sm">{viewCompany.officeAddress}</p>
              </div>

              <CompanyMedicinesSection companyId={viewCompany.id} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </PageCard>
  );
};

export default AdminMedicineCompaniesClient;
