import httpClient from "@/lib/http-client";
import { ApiResponse } from "@/types/api";
import { Member, MemberAddRequest, MemberUpdateRolesRequest } from "@/types/member";
import { MEMBER_API_ENDPOINTS } from "@/constants/member";

export const MEMBERS_QUERY_KEY = ["members"];

export const fetchMembers = async (): Promise<Member[]> => {
  const { data } = await httpClient.get<ApiResponse<Member[]>>(MEMBER_API_ENDPOINTS.LIST);
  return data.payload;
};

export const addMember = async (request: MemberAddRequest): Promise<void> => {
  await httpClient.post<ApiResponse<null>>(MEMBER_API_ENDPOINTS.ADD, request);
};

export const updateMemberRoles = async (
  memberId: number,
  request: MemberUpdateRolesRequest
): Promise<void> => {
  await httpClient.put<ApiResponse<null>>(MEMBER_API_ENDPOINTS.UPDATE_ROLES(memberId), request);
};

export const deleteMember = async (memberId: number): Promise<void> => {
  await httpClient.delete<ApiResponse<null>>(MEMBER_API_ENDPOINTS.DELETE(memberId));
};
