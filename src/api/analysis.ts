import axios from "axios";
import API_URL from "./config";
import { getUserIdHeader } from "./common";
import type {
  AnalysisDateRangeRequest,
  GetAnalysisDashboardRequest,
  GetAnalysisDashboardResponse,
  GetAnalysisSummaryResponse,
  GetBodyPartAnalysisResponse,
  GetBodyPartSetTimelineResponse,
  GetExerciseProgressResponse,
  GetExerciseSetTimelineResponse,
  ExerciseBodyPart,
} from "./types";

function buildDateParams(filters?: Omit<AnalysisDateRangeRequest, "userId">) {
  const params = new URLSearchParams();
  if (filters?.fromDate) params.set("fromDate", filters.fromDate);
  if (filters?.toDate) params.set("toDate", filters.toDate);
  const query = params.toString();
  return query ? `?${query}` : "";
}

export async function getAnalysisSummary(
  userId: string,
  filters?: Omit<AnalysisDateRangeRequest, "userId">,
): Promise<GetAnalysisSummaryResponse> {
  const query = buildDateParams(filters);
  const res = await axios.get<GetAnalysisSummaryResponse>(
    `${API_URL}/analysis/${userId}/summary${query}`,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function getExerciseProgress(
  userId: string,
  filters?: Omit<AnalysisDateRangeRequest, "userId">,
  exerciseId?: string,
): Promise<GetExerciseProgressResponse> {
  const params = new URLSearchParams();
  if (filters?.fromDate) params.set("fromDate", filters.fromDate);
  if (filters?.toDate) params.set("toDate", filters.toDate);
  if (exerciseId) params.set("exerciseId", exerciseId);
  const query = params.toString() ? `?${params.toString()}` : "";

  const res = await axios.get<GetExerciseProgressResponse>(
    `${API_URL}/analysis/${userId}/exercises/progress${query}`,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function getBodyPartAnalysis(
  userId: string,
  filters?: Omit<AnalysisDateRangeRequest, "userId">,
): Promise<GetBodyPartAnalysisResponse> {
  const query = buildDateParams(filters);
  const res = await axios.get<GetBodyPartAnalysisResponse>(
    `${API_URL}/analysis/${userId}/body-parts${query}`,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function getBodyPartSetTimeline(
  userId: string,
  bodyPart: ExerciseBodyPart,
  filters?: Omit<AnalysisDateRangeRequest, "userId">,
): Promise<GetBodyPartSetTimelineResponse> {
  const query = buildDateParams(filters);
  const res = await axios.get<GetBodyPartSetTimelineResponse>(
    `${API_URL}/analysis/${userId}/body-parts/${bodyPart}/sets${query}`,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function getExerciseSetTimeline(
  userId: string,
  exerciseId: string,
  filters?: Omit<AnalysisDateRangeRequest, "userId">,
): Promise<GetExerciseSetTimelineResponse> {
  const query = buildDateParams(filters);
  const res = await axios.get<GetExerciseSetTimelineResponse>(
    `${API_URL}/analysis/${userId}/exercises/${exerciseId}/sets${query}`,
    { headers: getUserIdHeader() },
  );
  return res.data;
}

export async function getAnalysisDashboard(
  userId: string,
  filters?: Omit<GetAnalysisDashboardRequest, "userId">,
): Promise<GetAnalysisDashboardResponse> {
  const params = new URLSearchParams();
  if (filters?.fromDate) params.set("fromDate", filters.fromDate);
  if (filters?.toDate) params.set("toDate", filters.toDate);
  if (filters?.selectedExerciseId) {
    params.set("selectedExerciseId", filters.selectedExerciseId);
  }
  if (typeof filters?.lookbackWorkouts === "number") {
    params.set("lookbackWorkouts", String(filters.lookbackWorkouts));
  }
  if (typeof filters?.comparisonSessions === "number") {
    params.set("comparisonSessions", String(filters.comparisonSessions));
  }

  const query = params.toString() ? `?${params.toString()}` : "";
  const res = await axios.get<GetAnalysisDashboardResponse>(
    `${API_URL}/analysis/${userId}/dashboard${query}`,
    { headers: getUserIdHeader() },
  );
  return res.data;
}
