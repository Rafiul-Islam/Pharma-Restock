import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface Props<T> {
  title: string;
  isLoading: boolean;
  items?: T[];
  emptyMessage: string;
  getKey: (item: T) => string | number;
  renderItem: (item: T) => ReactNode;
}

const RecentListCard = <T,>({
  title,
  isLoading,
  items,
  emptyMessage,
  getKey,
  renderItem,
}: Props<T>) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading ? (
          <>
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
          </>
        ) : items?.length ? (
          items.map((item) => <div key={getKey(item)}>{renderItem(item)}</div>)
        ) : (
          <p className="text-sm text-muted-foreground">{emptyMessage}</p>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentListCard;
