import { UserCheck, ClipboardList } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminDashboard } from "@/types/admin";

interface Props {
  dashboard?: AdminDashboard;
  isLoading: boolean;
}

const QuickStats = ({ dashboard, isLoading }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Card>
        <CardContent className="flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            {isLoading ? (
              <Skeleton className="h-7 w-10" />
            ) : (
              <p className="text-2xl font-bold tracking-tight">
                {dashboard?.pendingVerificationUserCount ?? 0}
              </p>
            )}
            <p className="text-sm font-medium">Pending Verification</p>
            <p className="text-xs text-muted-foreground">Users awaiting account verification</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            {isLoading ? (
              <Skeleton className="h-7 w-10" />
            ) : (
              <p className="text-2xl font-bold tracking-tight">
                {dashboard?.pendingOrderCount ?? 0}{" "}
                <span className="text-sm font-normal text-muted-foreground">
                  / {dashboard?.orderCount ?? 0} total
                </span>
              </p>
            )}
            <p className="text-sm font-medium">Pending Orders</p>
            <p className="text-xs text-muted-foreground">Restock orders awaiting approval</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuickStats;
