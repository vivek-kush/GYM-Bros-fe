/* eslint-disable react-hooks/set-state-in-effect */
// This page extracts the workout ID from the URL, fetches the full workout details, and displays all related exercises and sets.
"use client";
import Grid from "@mui/material/Grid";
import { useEffect, useState } from "react";
import { getFullWorkout } from "../../api/workout";
import { FullWorkoutResponse, Exercise } from "../../api/types";
import { useSearchParams } from "next/navigation";
import SelectExerciseDialog from "@/app/exercises/components/SelectExerciseDialog";
import { fetchExercises } from "@/api/exercise";
import * as workoutExerciseApi from "@/api/workoutExercise";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import WorkoutExercise from "./components/WorkoutExercise";
import Button from "@mui/material/Button/Button";
import { IconPlus } from "@tabler/icons-react";

const WorkoutDetailPage = () => {
  const searchParams = useSearchParams();
  const workoutId = searchParams.get("workoutId");
  const [workout, setWorkout] = useState<FullWorkoutResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Dialog state for editing/adding sets
  const [selectExerciseOpen, setSelectExerciseOpen] = useState(false);
  const [allExercises, setAllExercises] = useState<Exercise[]>([]);
  // For optimistic UI update
  const [, setAddingExercise] = useState(false);
  useEffect(() => {
    if (!workoutId) return;
    setLoading(true);
    getFullWorkout(workoutId)
      .then((data) => {
        setWorkout(data);
        setError(null);
      })
      .catch(() => {
        setError("Failed to fetch workout details.");
      })
      .finally(() => setLoading(false));
  }, [workoutId]);
  // Fetch all exercises for dialog
  useEffect(() => {
    if (!selectExerciseOpen || allExercises.length > 0) return;
    fetchExercises().then(setAllExercises);
  }, [selectExerciseOpen, allExercises.length]);

  if (loading)
    return (
      <Box sx={{ textAlign: "center", mt: 8 }}>
        <Typography variant="h5" color={colors.primary.dark}>
          Loading workout details...
        </Typography>
      </Box>
    );
  if (error)
    return (
      <Box sx={{ textAlign: "center", mt: 8 }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  if (!workout)
    return (
      <Box sx={{ textAlign: "center", mt: 8 }}>
        <Typography color="text.secondary">No workout found.</Typography>
      </Box>
    );

  // Function to handle adding a workout exercise
  const handleAddWorkoutExercise = async (exercise: Exercise | null) => {
    setSelectExerciseOpen(false);
    if (!workoutId || !exercise) return;
    setAddingExercise(true);
    try {
      // Call API to create new workout exercise

      await workoutExerciseApi.createWorkoutExercise({
        workoutId,
        exerciseId: exercise.id,
      });
      // Refetch workout details to update UI
      const updated = await getFullWorkout(workoutId);
      setWorkout(updated);
    } catch {
      // Optionally handle error
    } finally {
      setAddingExercise(false);
    }
  };

  // Function to delete a workout exercise and update the workout state
  const handleDeleteWorkoutExercise = async (workoutExerciseId: string) => {
    if (!workoutId) return;
    try {
      await workoutExerciseApi.deleteWorkoutExercise(workoutExerciseId);
      // Refetch workout details to update UI
      const updated = await getFullWorkout(workoutId);
      setWorkout(updated);
    } catch {
      // Optionally handle error
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        mx: "auto",
        minHeight: { xs: "auto", sm: 600 },
        borderRadius: { xs: 2.5, sm: 4 },
        background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.accent.light}33 100%)`,
        boxShadow: `0 8px 32px ${colors.primary.main}22`,
        p: { xs: 1.5, sm: 4 },
        position: "relative",
        overflow: "hidden",
        mt: { xs: 2, sm: 4 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: { xs: 2, md: 3 },
          flexWrap: { xs: "wrap", sm: "nowrap" },
          gap: { xs: 1, sm: 2 },
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: colors.primary.dark,
              letterSpacing: { xs: 0.4, sm: 1 },
              textShadow: `0 2px 8px ${colors.primary.light}22`,
              mb: 0.5,
              fontSize: { xs: "1.4rem", sm: "2.125rem" },
            }}
          >
            Workout Details
          </Typography>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              color: colors.accent.dark,
              fontSize: { xs: "1rem", sm: "1.5rem" },
            }}
          >
            {workout.name}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<IconPlus size={20} />}
          sx={{
            background: colors.accent.main,
            color: colors.accent.contrastText,
            boxShadow: `0 2px 8px ${colors.accent.main}33`,
            fontWeight: 600,
            fontSize: { xs: "0.8rem", sm: "0.92rem" },
            px: { xs: 1.5, sm: 2.5 },
            py: { xs: 0.85, sm: 1.1 },
            "&:hover": {
              background: colors.accent.dark,
            },
          }}
          onClick={() => setSelectExerciseOpen(true)}
        >
          <Box component="span" sx={{ display: { xs: "inline", sm: "none" } }}>
            Add
          </Box>
          <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
            Add Exercise
          </Box>
        </Button>
      </Box>
      <Box
        sx={{
          p: { xs: 1.2, sm: 2 },
          borderRadius: 3,
          background: colors.background.paper,
          border: `1px solid ${colors.primary.light}44`,
          boxShadow: `0 4px 18px ${colors.primary.main}18`,
          mb: 2,
        }}
      >
        <Box sx={{ width: "100%" }}>
          <Grid container spacing={2}>
            {workout.workoutExercises.map((ex) => (
              <WorkoutExercise
                key={ex.workoutExerciseId}
                exercise={ex.exercise}
                sets={ex.sets}
                workoutExerciseId={ex.workoutExerciseId}
                onDeleted={handleDeleteWorkoutExercise}
              />
            ))}
          </Grid>
        </Box>
      </Box>
      {/* Select Exercise Dialog */}
      <SelectExerciseDialog
        open={selectExerciseOpen}
        exercises={allExercises}
        onSelect={handleAddWorkoutExercise}
        onClose={() => setSelectExerciseOpen(false)}
      />
    </Box>
  );
};

export default WorkoutDetailPage;
