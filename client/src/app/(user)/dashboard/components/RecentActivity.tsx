import RecentListCard from "@/app/(user)/dashboard/components/RecentListCard";
import { AdminDashboard } from "@/types/admin";

interface Props {
  dashboard?: AdminDashboard;
  isLoading: boolean;
}

const RecentActivity = ({ dashboard, isLoading }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <RecentListCard
        title="Recently Added Medicines"
        isLoading={isLoading}
        items={dashboard?.recentMedicines}
        emptyMessage="No medicines added yet."
        getKey={(medicine) => medicine.id}
        renderItem={(medicine) => (
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{medicine.name}</span>
            <span className="text-muted-foreground">{medicine.company}</span>
          </div>
        )}
      />

      <RecentListCard
        title="Recently Added Shops"
        isLoading={isLoading}
        items={dashboard?.recentShops}
        emptyMessage="No shops added yet."
        getKey={(shop) => shop.id}
        renderItem={(shop) => (
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{shop.name}</span>
            <span className="text-muted-foreground">{shop.city}</span>
          </div>
        )}
      />
    </div>
  );
};

export default RecentActivity;
