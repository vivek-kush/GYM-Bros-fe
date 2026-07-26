/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import { Workout } from "@/api/types";
import { fetchWorkouts, createWorkout } from "@/api/workout";
import WorkoutTable from "@/app/allWorkouts/components/WorkoutTable";
import Button from "@mui/material/Button";
import { IconPlus } from "@tabler/icons-react";
import WorkoutModal from "@/app/allWorkouts/WorkoutModal";
import { useRouter } from "next/navigation";

export default function AllWorkoutsView() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();
  // Helper to create workout and route
  const handleCreateWorkout = async (workoutData: { name: string }) => {
    setModalOpen(false);
    try {
      const today = new Date();
      const dateStr = today.toISOString().slice(0, 10);
      const userId = localStorage.getItem("userId");
      if (!userId || !workoutData.name) return;
      const newWorkout = await createWorkout({
        date: dateStr,
        userId,
        name: workoutData.name,
      });
      router.push(`/workouts?workoutId=${newWorkout.id}`);
    } catch {}
  };

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setError("User not found");
      setLoading(false);
      return;
    }

    fetchWorkouts(userId)
      .then(setWorkouts)
      .catch(() => setError("Failed to load workouts"))
      .finally(() => setLoading(false));
  }, []);

  const onSuccessDelete = (workoutId: string) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== workoutId));
  };

  const onSuccessUpdate = (workout: Workout) => {
    setWorkouts((prev) => prev.map((w) => (w.id === workout.id ? workout : w)));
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
        display: "flex",
        flexDirection: "column",
        gap: { xs: 2, sm: 3 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: { xs: "wrap", sm: "nowrap" },
          gap: 2,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: colors.primary.dark,
            letterSpacing: { xs: 0.4, sm: 1 },
            textShadow: `0 2px 8px ${colors.primary.light}22`,
            fontSize: { xs: "1.4rem", sm: "2.125rem" },
          }}
        >
          All Workouts
        </Typography>
        <>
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
            onClick={() => setModalOpen(true)}
          >
            <Box
              component="span"
              sx={{ display: { xs: "inline", sm: "none" } }}
            >
              New
            </Box>
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" } }}
            >
              Start New Workout
            </Box>
          </Button>
          <WorkoutModal
            open={modalOpen}
            mode="add"
            onClose={() => setModalOpen(false)}
            onSubmit={handleCreateWorkout}
          />
        </>
      </Box>
      {error && <Typography color="error">{error}</Typography>}
      <Box
        sx={{
          width: "100%",
          p: { xs: 1.2, sm: 2 },
          borderRadius: 3,
          background: colors.background.paper,
          border: `1px solid ${colors.primary.light}44`,
          boxShadow: `0 4px 18px ${colors.primary.main}18`,
        }}
      >
        {loading ? (
          <Typography>Loading...</Typography>
        ) : workouts.length === 0 ? (
          <Typography
            color="text.secondary"
            sx={{ mt: 4, textAlign: "center" }}
          >
            No previous workouts found.
          </Typography>
        ) : (
          <WorkoutTable
            workouts={workouts}
            onDeleteSuccess={onSuccessDelete}
            onSuccessUpdate={onSuccessUpdate}
          />
        )}
      </Box>
      {/* Decorative accent circle */}
      <Box
        sx={{
          position: "absolute",
          right: -120,
          bottom: -120,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.accent.light}55 0%, transparent 70%)`,
          zIndex: 0,
        }}
      />
    </Box>
  );
}
