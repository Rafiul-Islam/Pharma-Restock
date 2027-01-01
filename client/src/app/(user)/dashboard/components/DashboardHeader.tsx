import { ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  name: string;
  roleLabel: string;
}

const DashboardHeader = ({ name, roleLabel }: Props) => {
  return (
    <Card>
      <CardContent className="flex flex-row items-center gap-3 p-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <ShieldCheck className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="font-semibold leading-tight">Admin Dashboard</p>
          <p className="text-sm text-muted-foreground">
            Signed in as {name || "Administrator"} &middot; {roleLabel}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardHeader;
