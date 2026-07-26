import axios from "axios";
import {
  GetWorkoutExerciseResponse,
  CreateWorkoutExerciseRequest,
} from "./types";
import API_URL from "./config";
import { getUserIdHeader } from "./common";

export async function createWorkoutExercise(
  data: CreateWorkoutExerciseRequest,
): Promise<GetWorkoutExerciseResponse> {
  const res = await axios.post<GetWorkoutExerciseResponse>(
    `${API_URL}/workout-exercises`,
    data,
    { headers: { "Content-Type": "application/json", ...getUserIdHeader() } },
  );
  return res.data;
}

export async function deleteWorkoutExercise(
  workoutExerciseId: string,
): Promise<void> {
  await axios.delete(`${API_URL}/workout-exercises/${workoutExerciseId}`, {
    headers: getUserIdHeader(),
  });
}
