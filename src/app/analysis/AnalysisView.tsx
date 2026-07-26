"use client";

import { useEffect, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import colors from "@/theme/colors";
import { getAnalysisDashboard } from "@/api/analysis";
import {
  type ExerciseSetComparison,
  type BodyPartAnalysisItem,
  type ExerciseProgressItem,
} from "@/api/types";
import AnalysisFilters from "./components/AnalysisFilters";
import BodyPartDistribution from "./components/BodyPartDistribution";
import BodyPartExerciseBreakdown from "./components/BodyPartExerciseBreakdown";
import ExerciseProgressCard from "./components/ExerciseProgressCard";
import type { DateFilterState } from "./components/types";
import { useSearchParams } from "next/navigation";

export default function AnalysisView() {
  type ExerciseSetComparisonView = {
    metricType: "reps" | "count" | "duration";
    sessions: ExerciseSetComparison["sessions"];
  };

  const searchParams = useSearchParams();
  const preferredExerciseId = searchParams.get("exerciseId") || "";

  const [userId] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem("userId") || "";
  });
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [draftFilters, setDraftFilters] = useState<DateFilterState>({
    fromDate: "",
    toDate: "",
  });
  const [appliedFilters, setAppliedFilters] = useState<DateFilterState>({
    fromDate: "",
    toDate: "",
  });

  const [exerciseProgress, setExerciseProgress] = useState<
    ExerciseProgressItem[]
  >([]);
  const [bodyParts, setBodyParts] = useState<BodyPartAnalysisItem[]>([]);

  const [selectedExerciseId, setSelectedExerciseId] = useState<string>("");
  const [exerciseSetComparison, setExerciseSetComparison] =
    useState<ExerciseSetComparisonView | null>(null);

  const requestedExerciseId = selectedExerciseId || preferredExerciseId;

  const requestFilters = useMemo(
    () => ({
      fromDate: appliedFilters.fromDate || undefined,
      toDate: appliedFilters.toDate || undefined,
    }),
    [appliedFilters],
  );

  useEffect(() => {
    if (!userId) return;

    async function loadDashboardAnalysis() {
      setLoading(true);
      setErrorMessage("");
      try {
        const dashboardRes = await getAnalysisDashboard(userId, {
          ...requestFilters,
          selectedExerciseId: requestedExerciseId || undefined,
          lookbackWorkouts: 30,
          comparisonSessions: 4,
        });

        setExerciseProgress(dashboardRes.exerciseProgress ?? []);
        setBodyParts(dashboardRes.bodyParts ?? []);
        const comparison = dashboardRes.exerciseSetComparison;
        setExerciseSetComparison(
          comparison?.sessions?.length && comparison.metricType
            ? {
                metricType: comparison.metricType,
                sessions: comparison.sessions,
              }
            : null,
        );

        setSelectedExerciseId((prev) => {
          const items = dashboardRes.exerciseProgress ?? [];
          const exists = items.some(
            (item: ExerciseProgressItem) => item.exerciseId === prev,
          );
          if (exists) return prev;

          const preferredExists = preferredExerciseId
            ? items.some(
                (item: ExerciseProgressItem) =>
                  item.exerciseId === preferredExerciseId,
              )
            : false;

          if (preferredExists) return preferredExerciseId;
          return items[0]?.exerciseId ?? "";
        });
      } catch {
        setErrorMessage("Unable to load analysis right now.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboardAnalysis();
  }, [userId, requestFilters, preferredExerciseId, requestedExerciseId]);

  const selectedExercise = exerciseProgress.find(
    (item) => item.exerciseId === selectedExerciseId,
  );

  return (
    <Box
      sx={{
        width: "100%",
        mx: "auto",
        minHeight: { xs: "auto", sm: 600 },
        borderRadius: { xs: 2.5, sm: 4 },
        background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.accent.light}33 100%)`,
        boxShadow: `0 8px 32px ${colors.primary.main}22`,
        p: { xs: 1.5, sm: 4 },
        position: "relative",
        overflow: "hidden",
        mt: { xs: 2, sm: 4 },
        display: "flex",
        flexDirection: "column",
        gap: { xs: 2, sm: 3 },
      }}
    >
      <Typography
        variant="h4"
        fontWeight={700}
        color={colors.primary.dark}
        sx={{
          letterSpacing: { xs: 0.4, sm: 1 },
          textShadow: `0 2px 8px ${colors.primary.light}22`,
          fontSize: { xs: "1.4rem", sm: "2.125rem" },
        }}
      >
        Workout Analysis
      </Typography>

      <AnalysisFilters
        draftFilters={draftFilters}
        appliedFilters={appliedFilters}
        onDraftChange={setDraftFilters}
        onApply={() => setAppliedFilters(draftFilters)}
        onReset={() => {
          const reset = { fromDate: "", toDate: "" };
          setDraftFilters(reset);
          setAppliedFilters(reset);
        }}
      />

      {errorMessage ? <Alert severity="error">{errorMessage}</Alert> : null}

      {loading ? (
        <Box
          sx={{
            minHeight: 220,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <BodyPartDistribution bodyParts={bodyParts} />

          <BodyPartExerciseBreakdown exerciseProgress={exerciseProgress} />

          <ExerciseProgressCard
            exerciseProgress={exerciseProgress}
            selectedExerciseId={selectedExerciseId}
            onSelectExercise={setSelectedExerciseId}
            selectedExercise={selectedExercise}
            exerciseSetComparison={
              selectedExerciseId ? exerciseSetComparison : null
            }
          />
        </>
      )}
    </Box>
  );
}
