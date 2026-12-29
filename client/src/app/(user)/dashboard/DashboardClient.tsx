"use client";

import { useQuery } from "@tanstack/react-query";
import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Shop } from "@/types/shop";
import { SHOP_API_ENDPOINTS } from "@/constants/user";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SectionErrorMessage from "@/components/SectionErrorMessage";

const fetchShops = async (): Promise<Shop[]> => {
  const { data } = await httpClient.get<ApiResponse<Shop[]>>(
    SHOP_API_ENDPOINTS.LIST
  );
  return data.payload;
};

export default function DashboardClient() {
  const { data: shops, isLoading, isError } = useQuery({
    queryKey: ["shops"],
    queryFn: fetchShops,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Shops</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading shops...</p>}

        {isError && <SectionErrorMessage message="Failed to load your shops. Please try again later." />}

        {!isLoading && !isError && shops?.length === 0 && (
          <p>You don&apos;t have any shops yet.</p>
        )}

        {!isLoading && !isError && shops && shops.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Area</TableHead>
                <TableHead>City</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shops.map((shop) => (
                <TableRow key={shop.id}>
                  <TableCell>{shop.name}</TableCell>
                  <TableCell>{shop.area}</TableCell>
                  <TableCell>{shop.city}</TableCell>
                  <TableCell>{shop.district}</TableCell>
                  <TableCell>{shop.address}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
