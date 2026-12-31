"use client";

import { useMemo, useState } from "react";
import { Check, Search, ShieldCheck, ShieldX } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { isAxiosError } from "@/lib/http-client";
import { ADMIN_SHOPS_QUERY_KEY, fetchShops, verifyShop } from "@/lib/shopApi";
import { ShopVerificationFilter } from "@/types/shop";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const AdminShopsClient = () => {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<ShopVerificationFilter>("UNVERIFIED");
  const [search, setSearch] = useState("");

  const { data: shops, isLoading, isError } = useQuery({
    queryKey: ADMIN_SHOPS_QUERY_KEY,
    queryFn: fetchShops,
  });

  const filteredShops = useMemo(() => {
    if (!shops) return shops;

    const normalizedSearch = search.trim().toLowerCase();
    const wantVerified = status === "VERIFIED";

    return shops.filter((shop) => {
      if (shop.verified !== wantVerified) return false;

      if (!normalizedSearch) return true;

      return [shop.name, shop.area, shop.city, shop.district, shop.address].some((field) =>
        field?.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [shops, status, search]);

  const { mutateAsync: toggleVerify, isPending } = useMutation({
    mutationFn: ({ shopId, verified }: { shopId: number; verified: boolean }) =>
      verifyShop(shopId, verified),
  });

  const handleToggleVerify = async (shopId: number, verified: boolean) => {
    try {
      await toggleVerify({ shopId, verified });
      await queryClient.invalidateQueries({ queryKey: ADMIN_SHOPS_QUERY_KEY });
      toast.success(verified ? "Shop verified successfully." : "Shop marked as unverified.");
    } catch (error: unknown) {
      let message = "Failed to update shop status.";
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    }
  };

  return (
    <PageCard title="Shops" description="Review and verify shops registered on the platform.">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={status} onValueChange={(value) => setStatus(value as ShopVerificationFilter)}>
          <TabsList>
            <TabsTrigger value="UNVERIFIED">Unverified</TabsTrigger>
            <TabsTrigger value="VERIFIED">Verified</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, city, area..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="mt-4">
        {isLoading && <p>Loading shops...</p>}

        {isError && (
          <SectionErrorMessage message="Failed to load shops. Please try again later." />
        )}

        {!isLoading && !isError && filteredShops?.length === 0 && (
          <p className="text-sm text-muted-foreground">No shops found.</p>
        )}

        {!isLoading && !isError && filteredShops && filteredShops.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredShops.map((shop) => (
                <TableRow key={shop.id}>
                  <TableCell>
                    <p className="font-medium">{shop.name}</p>
                    <p className="text-sm text-muted-foreground">{shop.address}</p>
                  </TableCell>
                  <TableCell>
                    {shop.area}, {shop.city}, {shop.district}
                  </TableCell>
                  <TableCell>
                    {shop.verified ? (
                      <Badge className="gap-1 bg-green-100 text-green-700 hover:bg-green-100">
                        <Check className="h-3 w-3" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="gap-1 text-amber-700">
                        Unverified
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {shop.verified ? (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isPending}
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => handleToggleVerify(shop.id, false)}
                      >
                        <ShieldX className="h-4 w-4" />
                        Unverify
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isPending}
                        onClick={() => handleToggleVerify(shop.id, true)}
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Verify
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </PageCard>
  );
};

export default AdminShopsClient;
