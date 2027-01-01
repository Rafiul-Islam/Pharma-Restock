export interface RecentMedicine {
  id: number;
  name: string;
  company: string;
}

export interface RecentShop {
  id: number;
  name: string;
  city: string;
}

export interface RoleBreakdown {
  role: string;
  count: number;
}

export interface AdminDashboard {
  shopCount: number;
  userCount: number;
  medicineCompanyCount: number;
  medicineCount: number;
  pendingVerificationUserCount: number;
  memberCount: number;
  orderCount: number;
  pendingOrderCount: number;
  recentMedicines: RecentMedicine[];
  recentShops: RecentShop[];
  usersByRole: RoleBreakdown[];
}
