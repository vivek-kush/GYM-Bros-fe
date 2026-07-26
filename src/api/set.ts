import axios from "axios";
import type {
  CreateSetRequest,
  CreateSetResponse,
  GetSetResponse,
  CreateSetRequest as UpdateSetRequest,
} from "./types";
import API_URL from "./config";
import { getUserIdHeader } from "./common";

export async function createSet(
  data: CreateSetRequest,
): Promise<CreateSetResponse> {
  const res = await axios.post<CreateSetResponse>(`${API_URL}/sets`, data, {
    headers: getUserIdHeader(),
  });
  return res.data;
}

export async function updateSet(
  setId: string,
  data: UpdateSetRequest,
): Promise<GetSetResponse> {
  const res = await axios.put<GetSetResponse>(
    `${API_URL}/sets/${setId}`,
    data,
    {
      headers: getUserIdHeader(),
    },
  );
  return res.data;
}

export async function deleteSet(setId: string): Promise<{ message: string }> {
  const res = await axios.delete<{ message: string }>(
    `${API_URL}/sets/${setId}`,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function getSet(setId: string): Promise<GetSetResponse> {
  const res = await axios.get<GetSetResponse>(`${API_URL}/sets/${setId}`, {
    headers: getUserIdHeader(),
  });
  return res.data;
}
