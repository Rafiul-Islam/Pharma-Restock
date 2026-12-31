"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Search } from "lucide-react";
import {
  MEDICINE_COMPANIES_QUERY_KEY,
  MEDICINE_COMPANIES_STALE_TIME,
  fetchMedicineCompanies,
} from "@/lib/medicineApi";
import { fetchRepresentatives, representativesQueryKey } from "@/lib/representativeApi";
import { USER_ROUTES } from "@/constants/user";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import RepresentativeCard from "@/app/(user)/shops/[shopId]/representatives/add/RepresentativeCard";

interface Props {
  shopId: number;
}

const AddRepresentativeForm = ({ shopId }: Props) => {
  const [search, setSearch] = useState("");

  const {
    data: companies,
    isLoading: isLoadingCompanies,
    isError: isCompaniesError,
  } = useQuery({
    queryKey: MEDICINE_COMPANIES_QUERY_KEY,
    queryFn: fetchMedicineCompanies,
    staleTime: MEDICINE_COMPANIES_STALE_TIME,
  });

  const {
    data: representatives,
    isLoading: isLoadingRepresentatives,
    isError: isRepresentativesError,
  } = useQuery({
    queryKey: representativesQueryKey(shopId),
    queryFn: () => fetchRepresentatives(shopId),
  });

  const representativeByCompanyId = useMemo(
    () => new Map((representatives ?? []).map((rep) => [rep.company.id, rep])),
    [representatives]
  );

  const filteredCompanies = useMemo(
    () =>
      (companies ?? []).filter((company) =>
        company.name.toLowerCase().includes(search.trim().toLowerCase())
      ),
    [companies, search]
  );

  const isLoading = isLoadingCompanies || isLoadingRepresentatives;
  const isError = isCompaniesError || isRepresentativesError;

  return (
    <PageCard
      title="Company Representatives"
      description="Set or update the representative for each medicine company"
      action={
        <Button variant="outline" asChild>
          <Link href={USER_ROUTES.SHOP_DETAILS(shopId)}>
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </Button>
      }
    >
      {isLoading && <p>Loading companies...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load data. Please try again later." />
      )}

      {!isLoading && !isError && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          {filteredCompanies.length === 0 ? (
            <p className="text-sm text-muted-foreground">No companies match your search.</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCompanies.map((company) => (
                <RepresentativeCard
                  key={company.id}
                  shopId={shopId}
                  company={company}
                  representative={representativeByCompanyId.get(company.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </PageCard>
  );
};

export default AddRepresentativeForm;
