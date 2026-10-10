-- Insert Roles
INSERT INTO roles (id, name, label) VALUES
(1, 'SUPER_ADMIN', 'Super Admin'),
(2, 'ADMIN', 'Admin'),
(3, 'SHOP_OWNER', 'Shop Owner'),
(4, 'SHOP_MANAGER', 'Shop Manager'),
(5, 'SHOP_SALESPERSON_MANAGER', 'Shop Salesperson Manager'),
(6, 'SHOP_SALESPERSON', 'Shop Salesperson');

-- Insert Permissions
INSERT INTO permissions (id, name, label) VALUES
(1, 'USER_CREATE', 'Create User'),
(2, 'USER_READ_All', 'Read All Users'),
(3, 'USER_READ_SINGLE_OWN', 'Read Own User'),
(4, 'USER_READ_SINGLE_OTHER', 'Read Other User'),
(5, 'USER_UPDATE', 'Update User'),
(6, 'USER_DELETE', 'Delete User'),
(7, 'SHOP_CREATE', 'Create Shop'),
(8, 'SHOP_READ_All', 'Read All Shops'),
(9, 'SHOP_READ_SINGLE_OWN', 'Read Own Shop'),
(10, 'SHOP_READ_SINGLE_OTHER', 'Read Other Shop'),
(11, 'SHOP_UPDATE', 'Update Shop'),
(12, 'SHOP_DELETE', 'Delete Shop'),
(13, 'SHOP_VERIFY', 'Verify Shop'),
(14, 'SHOP_EMPLOYEE_CREATE', 'Create Shop Employee'),
(15, 'SHOP_EMPLOYEE_READ_All', 'Read All Shop Employees'),
(16, 'SHOP_EMPLOYEE_READ_SINGLE_OWN', 'Read Own Shop Employee'),
(17, 'SHOP_EMPLOYEE_READ_SINGLE_OTHER', 'Read Other Shop Employee'),
(18, 'SHOP_EMPLOYEE_UPDATE', 'Update Shop Employee'),
(19, 'SHOP_EMPLOYEE_DELETE', 'Delete Shop Employee'),
(20, 'SHOP_ORDER_CREATE', 'Create Shop Order'),
(21, 'SHOP_ORDER_READ_All', 'Read All Shop Orders'),
(22, 'SHOP_ORDER_READ_SINGLE', 'Read Single Shop Order'),
(23, 'SHOP_ORDER_UPDATE', 'Update Shop Order'),
(24, 'SHOP_ORDER_DELETE', 'Delete Shop Order'),
(25, 'SHOP_ORDER_SUBMIT', 'Submit Shop Order'),
(26, 'SHOP_ORDER_VERIFY', 'Verify Shop Order'),
(27, 'SHOP_ORDER_DELIVER', 'Mark Shop Order Delivered'),
(28, 'MEDICINE_COMPANY_CREATE', 'Create Medicine Company'),
(29, 'MEDICINE_COMPANY_READ_All', 'Read All Medicine Companies'),
(30, 'MEDICINE_COMPANY_READ_SINGLE_OWN', 'Read Own Medicine Company'),
(31, 'MEDICINE_COMPANY_READ_SINGLE_OTHER', 'Read Other Medicine Company'),
(32, 'MEDICINE_COMPANY_UPDATE', 'Update Medicine Company'),
(33, 'MEDICINE_COMPANY_DELETE', 'Delete Medicine Company'),
(34, 'MEDICINE_CREATE', 'Create Medicine'),
(35, 'MEDICINE_READ_All', 'Read All Medicines'),
(36, 'MEDICINE_READ_SINGLE_OWN', 'Read Own Medicine'),
(37, 'MEDICINE_READ_SINGLE_OTHER', 'Read Other Medicine'),
(38, 'MEDICINE_UPDATE', 'Update Medicine'),
(39, 'MEDICINE_DELETE', 'Delete Medicine');

-- Map Roles to Permissions
-- SUPER_ADMIN
INSERT INTO roles_permissions (role_id, permission_id, is_default_for_role)
SELECT 1, p.id, TRUE FROM permissions p;

-- ADMIN
INSERT INTO roles_permissions (role_id, permission_id, is_default_for_role)
SELECT 2, p.id, TRUE FROM permissions p WHERE p.id BETWEEN 2 AND 39;

-- SHOP_OWNER
INSERT INTO roles_permissions (role_id, permission_id, is_default_for_role) VALUES
(3, 3, TRUE), (3, 5, TRUE), (3, 7, TRUE), (3, 9, TRUE), (3, 11, TRUE),
(3, 14, TRUE), (3, 15, TRUE), (3, 16, TRUE), (3, 18, TRUE), (3, 19, TRUE),
(3, 20, TRUE), (3, 21, TRUE), (3, 22, TRUE), (3, 23, TRUE), (3, 24, TRUE), (3, 25, TRUE), (3, 26, TRUE), (3, 27, TRUE),
(3, 28, TRUE), (3, 29, TRUE), (3, 30, TRUE), (3, 32, TRUE), (3, 33, TRUE),
(3, 34, TRUE), (3, 35, TRUE), (3, 36, TRUE), (3, 38, TRUE), (3, 39, TRUE);

-- SHOP_MANAGER
INSERT INTO roles_permissions (role_id, permission_id, is_default_for_role) VALUES
(4, 3, TRUE), (4, 5, TRUE), (4, 9, TRUE),
(4, 14, TRUE), (4, 15, TRUE), (4, 16, TRUE), (4, 18, TRUE),
(4, 20, TRUE), (4, 21, TRUE), (4, 22, TRUE), (4, 23, TRUE), (4, 25, TRUE), (4, 26, TRUE), (4, 27, TRUE),
(4, 28, TRUE), (4, 29, TRUE), (4, 30, TRUE), (4, 32, TRUE),
(4, 34, TRUE), (4, 35, TRUE), (4, 36, TRUE), (4, 38, TRUE);

-- SHOP_SALESPERSON_MANAGER
INSERT INTO roles_permissions (role_id, permission_id, is_default_for_role) VALUES
(5, 3, TRUE), (5, 5, TRUE), (5, 9, TRUE),
(5, 15, TRUE), (5, 16, TRUE),
(5, 20, TRUE), (5, 21, TRUE), (5, 22, TRUE), (5, 23, TRUE),
(5, 29, TRUE), (5, 30, TRUE),
(5, 35, TRUE), (5, 36, TRUE);

-- SHOP_SALESPERSON
INSERT INTO roles_permissions (role_id, permission_id, is_default_for_role) VALUES
(6, 3, TRUE), (6, 5, TRUE), (6, 9, TRUE),
(6, 20, TRUE), (6, 22, TRUE), (6, 23, TRUE),
(6, 29, TRUE), (6, 30, TRUE),
(6, 35, TRUE), (6, 36, TRUE);

-- Insert Order Statuses
INSERT INTO medicine_restock_order_statuses (id, name, label) VALUES
(1, 'DRAFT', 'Draft'),
(2, 'PENDING', 'Pending Approval'),
(3, 'VERIFIED', 'Verified & Sent to SR'),
(4, 'DELIVERED', 'Delivered'),
(5, 'CANCELLED', 'Cancelled');

-- Insert Pharmaceutical Companies
INSERT INTO medicine_companies (id, name, office_address) VALUES
(1, 'Square Pharmaceuticals Ltd.', 'Square Centre, 48 Mohakhali C/A, Dhaka-1212'),
(2, 'Incepta Pharmaceuticals Ltd.', '40 Shahid Tajuddin Sarani, Tejgaon I/A, Dhaka-1208'),
(3, 'Beximco Pharmaceuticals Ltd.', '19 Dhanmondi R/A, Road No. 7, Dhaka-1205'),
(4, 'Renata Limited', 'Plot # 1, Milk Vita Road, Section 7, Mirpur, Dhaka-1216'),
(5, 'Healthcare Pharmaceuticals Ltd.', 'Nasir Uddin Tower, 104 Kakrail, Dhaka-1000');

INSERT INTO medicines (id, name, power, company_id) VALUES
-- Square Pharmaceuticals Ltd. (Company ID: 1)
(1, 'Seclo', 20, 1),
(2, 'Napa Extra', 500, 1),
(3, 'Ace Plus', 500, 1),
(4, 'Ciprocin', 500, 1),
(5, 'Entacyd', 200, 1),
(6, 'Xinc', 20, 1),
(7, 'Fexo', 120, 1),
(8, 'Esonix', 20, 1),
(9, 'Bizoran', 5, 1),
(10, 'Amodis', 400, 1),

-- Incepta Pharmaceuticals Ltd. (Company ID: 2)
(11, 'Pantonix', 20, 2),
(12, 'Osartil', 50, 2),
(13, 'Monas', 10, 2),
(14, 'Pantobex', 20, 2),
(15, 'Doxiva', 400, 2),
(16, 'Filwel Gold', 0, 2),
(17, 'Lomotil', 2, 2),
(18, 'Cef-3', 200, 2),
(19, 'Azithrocin', 500, 2),
(20, 'Esloric', 100, 2),

-- Beximco Pharmaceuticals Ltd. (Company ID: 3)
(21, 'Napa Extend', 665, 3),
(22, 'Fast-3', 10, 3),
(23, 'Napa Rapid', 500, 3),
(24, 'Amdocal', 5, 3),
(25, 'Neocort', 5, 3),
(26, 'De-Rash', 0, 3),
(27, 'Befit', 500, 3),
(28, 'Azmasol', 100, 3),
(29, 'Tylace', 600, 3),
(30, 'Aristovit M', 0, 3),

-- Renata Limited (Company ID: 4)
(31, 'Maxpro', 20, 4),
(32, 'Alatrol', 10, 4),
(33, 'Pyralgin', 500, 4),
(34, 'Normanal', 10, 4),
(35, 'Rolac', 10, 4),
(36, 'Flexi', 100, 4),
(37, 'Oradexon', 1, 4),
(38, 'Cabolin', 1, 4),
(39, 'Denixil', 1, 4),
(40, 'Calbo-D', 500, 4),

-- Healthcare Pharmaceuticals Ltd. (Company ID: 5)
(41, 'Sergel', 20, 5),
(42, 'Tylenol', 500, 5),
(43, 'Rabel', 20, 5),
(44, 'Surbex-Z', 0, 5),
(45, 'Xeldrin', 500, 5),
(46, 'Progut', 10, 5),
(47, 'Tofen', 1, 5),
(48, 'Rosutin', 10, 5),
(49, 'Coralcal-D', 500, 5),
(50, 'Zymax', 500, 5);

-- Insert Users
INSERT INTO users (id, name, email, password, is_verified, verified_by, verified_at) VALUES
(1, 'Super Admin Owner', 'superadmin@system.com', '$2a$10$e8R6.pY8/7c7kH13pUfO8.p44XwH/uXoQzE0gXz8Y0bY0bY0bY0bY', TRUE, 'SYSTEM', CURRENT_TIMESTAMP),
(2, 'System Platform Admin', 'admin@system.com', '$2a$10$e8R6.pY8/7c7kH13pUfO8.p44XwH/uXoQzE0gXz8Y0bY0bY0bY0bY', TRUE, 'superadmin@system.com', CURRENT_TIMESTAMP);

-- Assign Roles to Users
INSERT INTO user_roles (user_id, role_id) VALUES
(1, 1),
(2, 2);

-- Assign User Permissions
INSERT INTO user_permissions (user_id, permission_id)
SELECT 1, id FROM permissions;

INSERT INTO user_permissions (user_id, permission_id)
SELECT 2, id FROM permissions WHERE id BETWEEN 2 AND 39;

-- Insert Addresses
INSERT INTO addresses (street, city, state, zip, user_id) VALUES
('Road 11, Block D, Banani', 'Dhaka', 'Dhaka Division', '1213', 1),
('House 45, Sector 3, Uttara', 'Dhaka', 'Dhaka Division', '1230', 2);

-- Sync Primary Key Sequence Values
SELECT setval(pg_get_serial_sequence('roles', 'id'), (SELECT MAX(id) FROM roles));
SELECT setval(pg_get_serial_sequence('permissions', 'id'), (SELECT MAX(id) FROM permissions));
SELECT setval(pg_get_serial_sequence('medicine_restock_order_statuses', 'id'), (SELECT MAX(id) FROM medicine_restock_order_statuses));
SELECT setval(pg_get_serial_sequence('medicine_companies', 'id'), (SELECT MAX(id) FROM medicine_companies));
SELECT setval(pg_get_serial_sequence('medicines', 'id'), (SELECT MAX(id) FROM medicines));
SELECT setval(pg_get_serial_sequence('users', 'id'), (SELECT MAX(id) FROM users));
SELECT setval(pg_get_serial_sequence('addresses', 'id'), (SELECT MAX(id) FROM addresses));