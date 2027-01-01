import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RoleBreakdown } from "@/types/admin";

interface Props {
  usersByRole?: RoleBreakdown[];
}

const RoleBreakdownCard = ({ usersByRole }: Props) => {
  if (!usersByRole?.length) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Users by Role</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {usersByRole.map((role) => (
          <Badge key={role.role} variant="secondary" className="gap-1.5">
            {role.role}
            <span className="font-semibold">{role.count}</span>
          </Badge>
        ))}
      </CardContent>
    </Card>
  );
};

export default RoleBreakdownCard;
