export const MEMBER_API_ENDPOINTS = {
  LIST: "/users",
  ADD: "/system/member",
  UPDATE_ROLES: (memberId: number) => `/users/${memberId}/roles`,
  DELETE: (memberId: number) => `/users/${memberId}`,
};

export const MEMBER_ROUTES = {
  LIST: "/admin/members",
  ADD: "/admin/members/add",
  EDIT: (memberId: number) => `/admin/members/${memberId}/edit`,
};

export const MEMBER_ROLE_OPTIONS = [
  { value: "ADMIN", label: "Admin" },
  { value: "SUPER_ADMIN", label: "Super Admin" },
];

export const MEMBER_MESSAGES = {
  ADD: {
    SUCCESS: "Member added successfully.",
    FAILURE: "Failed to add member.",
  },
  UPDATE: {
    SUCCESS: "Member updated successfully.",
    FAILURE: "Failed to update member.",
  },
  REMOVE: {
    CONFIRM_TITLE: "Remove member?",
    CONFIRM_TEXT: "This will permanently remove their account.",
    SUCCESS: "Member removed successfully.",
    FAILURE: "Failed to remove member.",
  },
};
