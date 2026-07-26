export type WorkoutModalMode = "add" | "update";
// --- Enums for Exercise ---
export enum ExerciseBodyPart {
  CHEST = "chest",
  SHOULDER = "shoulder",
  BACK = "back",
  UPPER_BACK = "upper_back",
  LEGS = "legs",
  BICEPS = "biceps",
  TRICEPS = "triceps",
  CORE = "core",
}

export enum ExerciseType {
  WEIGHTS = "weights",
  TIMING = "timing",
  COUNTS = "counts",
}

// --- User Workout Stats ---

export interface GetUserWorkoutStatsResponse {
  totalWorkouts: number;
  totalSets: number;
  totalExercises: number;
  lastWorkoutDate: string | null;
}
export interface GetUserWorkoutStatsRequest {
  userId: string;
}

// --- Analysis ---
export interface AnalysisDateRangeRequest {
  userId: string;
  fromDate?: string;
  toDate?: string;
}

export interface GetAnalysisSummaryResponse {
  userId: string;
  fromDate: string | null;
  toDate: string | null;
  totalWorkouts: number;
  totalWorkoutExercises: number;
  totalSets: number;
  totalVolume: number;
  totalReps: number;
  averageWeightPerSet: number;
  averageSetsPerWorkout: number;
}

export interface ExerciseProgressTimelinePoint {
  date: string;
  sets: number;
  averageWeight: number;
  averageReps: number;
  maxWeight: number;
  maxReps: number;
  totalVolume: number;
}

export interface ExerciseProgressItem {
  exerciseId: string;
  exerciseName: string;
  bodyPart: ExerciseBodyPart;
  totalSets: number;
  totalReps: number;
  totalVolume: number;
  averageWeightPerSet: number;
  averageRepsPerSet: number;
  maxWeight: number;
  maxReps: number;
  firstWorkoutDate: string | null;
  lastWorkoutDate: string | null;
  weightProgress: number;
  repsProgress: number;
  timeline: ExerciseProgressTimelinePoint[];
}

export interface GetExerciseProgressRequest extends AnalysisDateRangeRequest {
  exerciseId?: string;
}

export interface GetExerciseProgressResponse {
  userId: string;
  fromDate: string | null;
  toDate: string | null;
  items: ExerciseProgressItem[];
}

export interface BodyPartAnalysisItem {
  bodyPart: ExerciseBodyPart;
  totalSets: number;
  totalReps: number;
  totalVolume: number;
  totalWorkoutExercises: number;
  uniqueExercises: number;
  percentageOfTotalSets: number;
}

export interface GetBodyPartAnalysisResponse {
  userId: string;
  fromDate: string | null;
  toDate: string | null;
  items: BodyPartAnalysisItem[];
}

export interface GetBodyPartSetTimelineRequest extends AnalysisDateRangeRequest {
  bodyPart: ExerciseBodyPart;
}

export interface BodyPartSetTimelinePoint {
  date: string;
  totalSets: number;
  totalReps: number;
  totalVolume: number;
}

export interface GetBodyPartSetTimelineResponse {
  userId: string;
  bodyPart: ExerciseBodyPart;
  fromDate: string | null;
  toDate: string | null;
  totalSets: number;
  timeline: BodyPartSetTimelinePoint[];
}

export interface GetExerciseSetTimelineRequest extends AnalysisDateRangeRequest {
  exerciseId: string;
}

export interface ExerciseSetTimelinePoint {
  date: string;
  totalSets: number;
  averageWeight: number;
  averageReps: number;
  maxWeight: number;
  maxReps: number;
  totalVolume: number;
}

export interface GetExerciseSetTimelineResponse {
  userId: string;
  exerciseId: string;
  exerciseName: string | null;
  bodyPart: ExerciseBodyPart | null;
  fromDate: string | null;
  toDate: string | null;
  totalSets: number;
  timeline: ExerciseSetTimelinePoint[];
}

export interface GetAnalysisDashboardRequest extends AnalysisDateRangeRequest {
  selectedExerciseId?: string;
  lookbackWorkouts?: number;
  comparisonSessions?: number;
}

export type ExerciseComparisonMetricType = "reps" | "count" | "duration";

export interface ExerciseSetComparisonSet {
  weight: number;
  metricValue: number;
}

export interface ExerciseSetComparisonSession {
  date: string;
  sets: ExerciseSetComparisonSet[];
}

export interface ExerciseSetComparison {
  exerciseId: string | null;
  metricType: ExerciseComparisonMetricType | null;
  sessions: ExerciseSetComparisonSession[];
}

export interface GetAnalysisDashboardResponse {
  userId: string;
  fromDate: string | null;
  toDate: string | null;
  exerciseProgress: ExerciseProgressItem[];
  bodyParts: BodyPartAnalysisItem[];
  exerciseSetComparison: ExerciseSetComparison;
}

// --- Copy Workout ---
export interface CopyWorkoutRequest {
  userId: string;
  newName: string;
  newDate: string;
  date?: string;
  workoutId?: string;
}
export interface CopyWorkoutResponse {
  message: string;
  newWorkoutId: string;
}
// --- Full Workout Response ---

// --- App ---
export type GetHelloResponse = string;

// --- User ---
export interface RegisterUserRequest {
  name: string;
  username: string;
  email: string;
  password: string;
  height?: number;
  weight?: number;
  dateOfBirth?: string;
}
export interface RegisterUserResponse {
  message: string;
  userId: string;
}
export interface LoginUserRequest {
  username: string;
  password: string;
}
export interface LoginUserResponse {
  message: string;
  userId: string;
}
export interface GetUserResponse {
  userId: string;
  name: string;
  username: string;
  email: string;
  height?: number;
  weight?: number;
  dateOfBirth?: string;
  createdAt: string;
  updatedAt: string;
  BMI?: number;
}
export type UpdateUserRequest = Partial<RegisterUserRequest & { bmi: number }>;
export type UpdateUserResponse = GetUserResponse;
export interface DeleteUserResponse {
  message: string;
}
export interface UserBmiHistoryItem {
  id: string;
  userId: string;
  bmi: number;
  weight: number;
  height: number;
  recordedAt: string;
}
export type GetUserBmiHistoryResponse = UserBmiHistoryItem[];

// --- Exercise ---
export interface CreateExerciseRequest {
  name: string;
  bodyPart: ExerciseBodyPart;
  type: ExerciseType;
}
export type CreateExerciseResponse = Exercise;
export interface Exercise {
  id: string;
  name: string;
  bodyPart: ExerciseBodyPart;
  type: ExerciseType;
  createdAt: string;
  updatedAt: string;
}
export type GetExercisesResponse = Exercise[];
export type GetExerciseResponse = Exercise;
export type UpdateExerciseRequest = Partial<CreateExerciseRequest>;
export interface DeleteExerciseResponse {
  message: string;
}

// --- Workout ---
export interface CreateWorkoutRequest {
  date: string;
  userId: string;
  name: string;
}
export type CreateWorkoutResponse = Workout;

export interface Workout {
  id: string;
  date: string;
  userId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface FullWorkoutResponse extends Workout {
  workoutExercises: Array<{
    workoutExerciseId: string;
    exercise: Exercise;
    sets: SetEntity[];
  }>;
}

export type GetWorkoutsResponse = Workout[];
export type GetWorkoutResponse = Workout;
export type UpdateWorkoutRequest = Partial<
  Pick<CreateWorkoutRequest, "date" | "userId" | "name">
>;
export interface DeleteWorkoutResponse {
  message: string;
}

export interface ImportWorkoutRequest {
  date: string;
  userId: string;
  name: string;
  exercises: Array<{
    exerciseId: string;
    sets: Array<{
      reps?: number;
      weight?: number;
      duration?: string;
      count?: number;
    }>;
  }>;
}
export interface ImportWorkoutResponse {
  message: string;
  workoutId: string;
}

// --- WorkoutExercise ---
export interface CreateWorkoutExerciseRequest {
  workoutId: string;
  exerciseId: string;
}
export type CreateWorkoutExerciseResponse = WorkoutExercise;
export interface WorkoutExercise {
  id: string;
  workoutId: string;
  exerciseId: string;
  createdAt: string;
  updatedAt: string;
}
export type GetWorkoutExercisesResponse = WorkoutExercise[];
export type GetWorkoutExerciseResponse = WorkoutExercise;
export type UpdateWorkoutExerciseRequest =
  Partial<CreateWorkoutExerciseRequest>;
export interface DeleteWorkoutExerciseResponse {
  message: string;
}

// --- Set ---
export interface CreateSetRequest {
  workoutExerciseId: string;
  reps?: number;
  weight?: number;
  duration?: string;
  count?: number;
}
export type CreateSetResponse = SetEntity;
export interface SetEntity {
  id: string;
  workoutExerciseId: string;
  reps?: number;
  weight?: number;
  duration?: string;
  count?: number;
  createdAt: string;
  updatedAt: string;
}
export type GetSetsResponse = SetEntity[];
export type GetSetResponse = SetEntity;
export type UpdateSetRequest = Partial<CreateSetRequest>;
export interface DeleteSetResponse {
  message: string;
}
