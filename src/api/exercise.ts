import axios from "axios";
import type {
  GetExercisesResponse,
  CreateExerciseRequest,
  CreateExerciseResponse,
} from "./types";

import API_URL from "./config";
import { getUserIdHeader } from "./common";

export async function fetchExercises(): Promise<GetExercisesResponse> {
  const res = await axios.get<GetExercisesResponse>(`${API_URL}/exercises`, {
    headers: getUserIdHeader(),
  });
  return res.data;
}

export async function createExercise(
  data: CreateExerciseRequest,
): Promise<CreateExerciseResponse> {
  const res = await axios.post<CreateExerciseResponse>(
    `${API_URL}/exercises`,
    data,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function updateExercise(
  id: string,
  data: CreateExerciseRequest,
): Promise<CreateExerciseResponse> {
  const res = await axios.put<CreateExerciseResponse>(
    `${API_URL}/exercises/${id}`,
    data,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function deleteExercise(id: string): Promise<void> {
  await axios.delete(`${API_URL}/exercises/${id}`, {
    headers: getUserIdHeader(),
  });
}
