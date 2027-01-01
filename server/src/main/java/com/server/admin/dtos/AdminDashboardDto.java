package com.server.admin.dtos;

import lombok.Data;

import java.util.List;

@Data
public class AdminDashboardDto {

    private Long shopCount;
    private Long userCount;
    private Long medicineCompanyCount;
    private Long medicineCount;

    private Long pendingVerificationUserCount;
    private Long memberCount;
    private Long orderCount;
    private Long pendingOrderCount;

    private List<RecentMedicineDto> recentMedicines;
    private List<RecentShopDto> recentShops;
    private List<RoleBreakdownDto> usersByRole;

    @Data
    public static class RecentMedicineDto {
        private Long id;
        private String name;
        private String company;
    }

    @Data
    public static class RecentShopDto {
        private Long id;
        private String name;
        private String city;
    }

    @Data
    public static class RoleBreakdownDto {
        private String role;
        private Long count;
    }
}

