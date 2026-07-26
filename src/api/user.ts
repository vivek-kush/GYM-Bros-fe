import axios from "axios";
import type {
  GetUserBmiHistoryResponse,
  GetUserResponse,
  UpdateUserRequest,
} from "./types";
import API_URL from "./config";
import { getUserIdHeader } from "./common";

export async function fetchUser(userId: string): Promise<GetUserResponse> {
  const res = await axios.get<GetUserResponse>(`${API_URL}/users/${userId}`, {
    headers: getUserIdHeader(),
  });
  return res.data;
}

export async function updateUser(
  userId: string,
  data: UpdateUserRequest,
): Promise<GetUserResponse> {
  const res = await axios.put<GetUserResponse>(
    `${API_URL}/users/${userId}`,
    data,
    {
      headers: getUserIdHeader(),
    },
  );
  return res.data;
}

export async function getUserBmiHistory(
  userId: string,
): Promise<GetUserBmiHistoryResponse> {
  const res = await axios.get<GetUserBmiHistoryResponse>(
    `${API_URL}/users/${userId}/bmi-history`,
    {
      headers: getUserIdHeader(),
    },
  );
  return res.data;
}
