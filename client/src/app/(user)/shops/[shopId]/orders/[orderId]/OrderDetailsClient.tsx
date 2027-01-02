"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Pencil, Printer, RotateCcw, Truck, X } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { isAxiosError } from "@/lib/http-client";
import { canApproveOrder } from "@/lib/roles";
import { USER_ROUTES } from "@/constants/user";
import { ORDER_MESSAGES, ORDER_ROUTES, ORDER_STATUS } from "@/constants/order";
import {
  approveOrder,
  deliverOrder,
  fetchOrder,
  ordersQueryKey,
  orderQueryKey,
  requestOrderApproval,
  sendOrderBackToDraft,
} from "@/lib/orderApi";
import PageCard from "@/components/PageCard";
import SectionErrorMessage from "@/components/SectionErrorMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ALL_COMPANIES = "all";

interface Props {
  shopId: number;
  orderId: string;
}

const OrderDetailsClient = ({ shopId, orderId }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const canApprove = canApproveOrder(session?.user?.roles);

  const [isRequestingApproval, setIsRequestingApproval] = useState(false);
  const [isSendingBackToDraft, setIsSendingBackToDraft] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [isDelivering, setIsDelivering] = useState(false);
  const [companyFilter, setCompanyFilter] = useState(ALL_COMPANIES);

  const { data: order, isLoading, isError } = useQuery({
    queryKey: orderQueryKey(shopId, orderId),
    queryFn: () => fetchOrder(shopId, orderId),
  });

  const companies = useMemo(() => {
    if (!order) return [];
    return Array.from(new Set(order.cartItems.map((item) => item.medicine.company))).sort();
  }, [order]);

  const filteredCartItems = useMemo(() => {
    if (!order) return [];
    if (companyFilter === ALL_COMPANIES) return order.cartItems;
    return order.cartItems.filter((item) => item.medicine.company === companyFilter);
  }, [order, companyFilter]);

  const handlePrint = () => {
    window.print();
  };

  const { mutateAsync: requestApproval } = useMutation({
    mutationFn: () => requestOrderApproval(shopId, orderId),
  });

  const { mutateAsync: backToDraft } = useMutation({
    mutationFn: () => sendOrderBackToDraft(shopId, orderId),
  });

  const { mutateAsync: approve } = useMutation({
    mutationFn: () => approveOrder(shopId, orderId),
  });

  const { mutateAsync: deliver } = useMutation({
    mutationFn: () => deliverOrder(shopId, orderId),
  });

  const refreshOrderQueries = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: orderQueryKey(shopId, orderId),
        refetchType: "all",
      }),
      queryClient.invalidateQueries({
        queryKey: ordersQueryKey(shopId),
        refetchType: "all",
      }),
    ]);

  const handleBackToDraft = async () => {
    const result = await Swal.fire({
      title: ORDER_MESSAGES.BACK_TO_DRAFT.CONFIRM_TITLE,
      text: ORDER_MESSAGES.BACK_TO_DRAFT.CONFIRM_TEXT,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, send back to draft",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      setIsSendingBackToDraft(true);
      await backToDraft();
      await refreshOrderQueries();
      toast.success(ORDER_MESSAGES.BACK_TO_DRAFT.SUCCESS);
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.BACK_TO_DRAFT.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setIsSendingBackToDraft(false);
    }
  };

  const handleApprove = async () => {
    const result = await Swal.fire({
      title: ORDER_MESSAGES.APPROVE.CONFIRM_TITLE,
      text: ORDER_MESSAGES.APPROVE.CONFIRM_TEXT,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, approve",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      setIsApproving(true);
      await approve();
      await refreshOrderQueries();
      toast.success(ORDER_MESSAGES.APPROVE.SUCCESS);
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.APPROVE.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setIsApproving(false);
    }
  };

  const handleDeliver = async () => {
    const result = await Swal.fire({
      title: ORDER_MESSAGES.DELIVER.CONFIRM_TITLE,
      text: ORDER_MESSAGES.DELIVER.CONFIRM_TEXT,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, deliver",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      setIsDelivering(true);
      await deliver();
      await refreshOrderQueries();
      toast.success(ORDER_MESSAGES.DELIVER.SUCCESS);
      router.push(USER_ROUTES.SHOP_DETAILS(shopId));
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.DELIVER.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setIsDelivering(false);
    }
  };

  const handleRequestApproval = async () => {
    const result = await Swal.fire({
      title: ORDER_MESSAGES.REQUEST_APPROVAL.CONFIRM_TITLE,
      text: ORDER_MESSAGES.REQUEST_APPROVAL.CONFIRM_TEXT,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, ask for approval",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      setIsRequestingApproval(true);
      await requestApproval();
      await refreshOrderQueries();
      toast.success(ORDER_MESSAGES.REQUEST_APPROVAL.SUCCESS);
    } catch (error: unknown) {
      let message = ORDER_MESSAGES.REQUEST_APPROVAL.FAILURE;
      if (isAxiosError(error)) {
        message = (error.response?.data?.message as string) || message;
      }
      toast.error(message);
    } finally {
      setIsRequestingApproval(false);
    }
  };

  return (
    <PageCard
      title="Order Details"
      action={
        <div className="flex gap-2 print:hidden">
          <Button variant="outline" asChild>
            <Link href={USER_ROUTES.SHOP_DETAILS(shopId)}>
              <ArrowLeft className="h-4 w-4" />
              Back to Shop
            </Link>
          </Button>
          {!isLoading && !isError && order && (
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="h-4 w-4" />
              Print
            </Button>
          )}
          {!isLoading && !isError && order && order.status === ORDER_STATUS.DRAFT && (
            <Button asChild>
              <Link href={ORDER_ROUTES.EDIT(shopId, orderId)}>
                <Pencil className="h-4 w-4" />
                Edit
              </Link>
            </Button>
          )}
        </div>
      }
    >
      {isLoading && <p>Loading order details...</p>}

      {isError && (
        <SectionErrorMessage message="Failed to load order details. Please try again later." />
      )}

      {!isLoading && !isError && !order && (
        <SectionErrorMessage message="Order not found." />
      )}

      {!isLoading && !isError && order && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-semibold">{order.title}</h2>
            <Badge className="print:hidden">{order.status}</Badge>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted-foreground">Shop</dt>
              <dd className="font-medium">{order.shop.name}</dd>
            </div>
            <div className="hidden print:block">
              <dt className="text-sm text-muted-foreground">Address</dt>
              <dd className="font-medium">{order.shop.address}</dd>
            </div>
            <div className="hidden print:block">
              <dt className="text-sm text-muted-foreground">Area</dt>
              <dd className="font-medium">{order.shop.area}</dd>
            </div>
            <div className="hidden print:block">
              <dt className="text-sm text-muted-foreground">City</dt>
              <dd className="font-medium">{order.shop.city}</dd>
            </div>
            <div className="hidden print:block">
              <dt className="text-sm text-muted-foreground">District</dt>
              <dd className="font-medium">{order.shop.district}</dd>
            </div>
          </dl>

          <div>
            <dt className="text-sm text-muted-foreground">Total</dt>
            <dd className="font-medium">{order.total}</dd>
          </div>

          {order.status === ORDER_STATUS.DRAFT && (
            <div className="flex justify-end print:hidden">
              <Button onClick={handleRequestApproval} disabled={isRequestingApproval}>
                <CheckCircle2 className="h-4 w-4" />
                {isRequestingApproval ? "Submitting..." : "Ask for Approval"}
              </Button>
            </div>
          )}

          {order.status === ORDER_STATUS.PENDING && canApprove && (
            <div className="flex justify-end gap-2 print:hidden">
              <Button
                variant="outline"
                onClick={handleBackToDraft}
                disabled={isSendingBackToDraft || isApproving}
              >
                <RotateCcw className="h-4 w-4" />
                {isSendingBackToDraft ? "Sending..." : "Back to Draft"}
              </Button>
              <Button onClick={handleApprove} disabled={isSendingBackToDraft || isApproving}>
                <CheckCircle2 className="h-4 w-4" />
                {isApproving ? "Approving..." : "Approve"}
              </Button>
            </div>
          )}

          {order.status === ORDER_STATUS.APPROVED && (
            <div className="flex justify-end gap-2 print:hidden">
              <Button
                variant="outline"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={handleBackToDraft}
                disabled={isSendingBackToDraft || isDelivering}
              >
                <X className="h-4 w-4" />
                {isSendingBackToDraft ? "Sending..." : "Back to Draft"}
              </Button>
              <Button onClick={handleDeliver} disabled={isDelivering || isSendingBackToDraft}>
                <Truck className="h-4 w-4" />
                {isDelivering ? "Sending..." : "Deliver to Company"}
              </Button>
            </div>
          )}

          {companies.length > 0 && (
            <div className="flex items-center gap-3 print:hidden">
              <span className="text-sm font-medium text-muted-foreground">
                Filter by Company
              </span>
              <Select value={companyFilter} onValueChange={setCompanyFilter}>
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="All Companies" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_COMPANIES}>All Companies</SelectItem>
                  {companies.map((company) => (
                    <SelectItem key={company} value={company}>
                      {company}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SL</TableHead>
                <TableHead>Medicine</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Power</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead className="print:hidden">Last Updated By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCartItems.map((item, index) => (
                <TableRow key={item.medicine.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.medicine.name}</TableCell>
                  <TableCell>{item.medicine.company}</TableCell>
                  <TableCell>{item.medicine.power}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell className="print:hidden">{item.lastUpdatedBy}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </PageCard>
  );
};

export default OrderDetailsClient;
