import type {
  CreateWorkoutRequest,
  CreateWorkoutResponse,
  GetWorkoutResponse,
  CopyWorkoutRequest,
  CopyWorkoutResponse,
} from "./types";

import axios from "axios";
import type {
  GetWorkoutsResponse,
  FullWorkoutResponse,
  GetUserWorkoutStatsResponse,
} from "./types";
import API_URL from "./config";
import { getUserIdHeader } from "./common";

// Fetch user stats by userId
export async function getUserStats(
  userId: string,
): Promise<GetUserWorkoutStatsResponse> {
  const res = await axios.get<GetUserWorkoutStatsResponse>(
    `${API_URL}/workouts/stats/${userId}`,
    {
      headers: getUserIdHeader(),
    },
  );
  return res.data;
}

export async function deleteWorkout(id: string): Promise<void> {
  await axios.delete(`${API_URL}/workouts/${id}`, {
    headers: getUserIdHeader(),
  });
}

export async function updateWorkout(
  workoutId: string,
  workoutData: Partial<CreateWorkoutRequest>,
) {
  const res = await axios.put<GetWorkoutResponse>(`${API_URL}/workouts/${workoutId}`, workoutData, {
    headers: getUserIdHeader(),
  });
  return res.data;
}

export async function createWorkout(
  data: CreateWorkoutRequest,
): Promise<CreateWorkoutResponse> {
  const res = await axios.post<CreateWorkoutResponse>(
    `${API_URL}/workouts`,
    data,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function copyWorkout(
  data: CopyWorkoutRequest,
): Promise<CopyWorkoutResponse> {
  const res = await axios.post<CopyWorkoutResponse>(
    `${API_URL}/workouts/copy`,
    data,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function fetchWorkouts(userId: string): Promise<GetWorkoutsResponse> {
  const res = await axios.get<GetWorkoutsResponse>(`${API_URL}/workouts/all/${userId}`, {
    headers: getUserIdHeader(),
  });
  return res.data;
}

export async function getFullWorkout(id: string): Promise<FullWorkoutResponse> {
  const res = await axios.get<FullWorkoutResponse>(
    `${API_URL}/workouts/${id}`,
    {
      headers: getUserIdHeader(),
    },
  );
  return res.data;
}
