import Box from "@mui/material/Box";
import StatBox from "./StatBox";
import { formatDisplayDate } from "@/utils/formatDate";
import colors from "@/theme/colors";
import type { GetUserResponse, GetUserWorkoutStatsResponse } from "@/api/types";

interface HomeStatsGridProps {
  stats: GetUserWorkoutStatsResponse | null;
  user: GetUserResponse | null;
}

function calculateAge(dateOfBirth: string | undefined): string {
  if (!dateOfBirth) return "-";
  const birthDate = new Date(dateOfBirth);
  if (isNaN(birthDate.getTime())) return "-";

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const hasNotHadBirthdayThisYear =
    today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate());

  if (hasNotHadBirthdayThisYear) age -= 1;
  return age >= 0 ? String(age) : "-";
}

function getLastWorkoutColor(date: string | Date | null | undefined): string {
  if (!date) return colors.accent.main;
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return colors.accent.main;

  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays > 7 ? colors.error.light : colors.primary.main;
}

function getDaysSinceLastWorkout(
  date: string | Date | null | undefined,
): string {
  if (!date) return "-";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "-";

  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  if (diffMs < 0) return "0d";
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return `${diffDays}d`;
}

function getBmiColor(bmi: number | undefined): string {
  if (typeof bmi !== "number" || !Number.isFinite(bmi)) {
    return colors.primary.main;
  }
  if (bmi < 18.5) return colors.warning.main;
  if (bmi < 25) return colors.success.main;
  if (bmi < 30) return colors.error.light;
  return colors.error.main;
}

function getBmiLabel(bmi: number | undefined): string {
  if (typeof bmi !== "number" || !Number.isFinite(bmi)) return "-";
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Healthy";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

function getWeightColor(bmi: number | undefined): string {
  if (typeof bmi !== "number" || !Number.isFinite(bmi)) {
    return colors.text.secondary;
  }
  if (bmi < 18.5) return colors.warning.main;
  if (bmi < 25) return colors.success.light;
  if (bmi < 30) return colors.error.light;
  return colors.error.main;
}

function getBmiValue(bmi: number | undefined): string {
  if (typeof bmi !== "number" || !Number.isFinite(bmi)) return "-";
  return bmi.toFixed(1);
}

export default function HomeStatsGrid({ stats, user }: HomeStatsGridProps) {
  const bmiValue = getBmiValue(user?.BMI);
  const bmiColor = getBmiColor(user?.BMI);
  const bmiLabel = getBmiLabel(user?.BMI);
  const weightColor = getWeightColor(user?.BMI);
  const age = calculateAge(user?.dateOfBirth);
  const height =
    typeof user?.height === "number" && Number.isFinite(user.height)
      ? `${user.height} cm`
      : "-";
  const weight =
    typeof user?.weight === "number" && Number.isFinite(user.weight)
      ? `${user.weight} kg`
      : "-";
  const memberSince = formatDisplayDate(user?.createdAt);
  const daysSinceLastWorkout = getDaysSinceLastWorkout(stats?.lastWorkoutDate);

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
          md: "1fr 1fr 1fr",
          lg: "1fr 1fr 1fr 1fr",
        },
        gap: 2,
        mb: 2,
      }}
    >
      <StatBox label="Total Workouts" value={stats?.totalWorkouts ?? "-"} />
      <StatBox label="Total Exercises" value={stats?.totalExercises ?? "-"} />
      <StatBox label="Total Sets" value={stats?.totalSets ?? "-"} />
      <StatBox label="BMI" value={bmiValue} textColor={bmiColor} />
      <StatBox label="BMI Status" value={bmiLabel} textColor={bmiColor} />
      <StatBox label="Age" value={age} />
      <StatBox label="Weight" value={weight} textColor={weightColor} />
      <StatBox label="Height" value={height} />
      <StatBox
        label="Last Workout"
        value={formatDisplayDate(stats?.lastWorkoutDate)}
        textColor={getLastWorkoutColor(stats?.lastWorkoutDate)}
      />
      <StatBox label="Days Since Workout" value={daysSinceLastWorkout} />
      <StatBox label="Member Since" value={memberSince} />
    </Box>
  );
}
