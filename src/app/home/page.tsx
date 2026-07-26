"use client";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import colors from "@/theme/colors";
import { useEffect, useState } from "react";
import { getUserStats } from "@/api/workout";
import WorkoutModal from "../allWorkouts/WorkoutModal";
import { fetchUser } from "@/api/user";
import {
  CopyWorkoutRequest,
  GetUserResponse,
  GetUserWorkoutStatsResponse,
  Workout,
} from "@/api/types";
import { copyWorkout, createWorkout } from "@/api/workout";
import { useRouter } from "next/navigation";
import quotesData from "@/utils/quotes.json";
import HomeStatsGrid from "./components/HomeStatsGrid";
import HomeActionButtons from "./components/HomeActionButtons";
import PreviousWorkoutSelectorModal from "../allWorkouts/components/PreviousWorkoutSelectorModal";
import ProfileHeaderCard from "../common/components/ProfileHeaderCard";

export default function HomePage() {
  const router = useRouter();
  const quotePool = quotesData.MotivationalQuotes;
  const [motivationQuote] = useState<string>(() => {
    if (!quotePool.length) return "Show up for yourself today.";
    return quotePool[Math.floor(Math.random() * quotePool.length)];
  });
  const [user, setUser] = useState<GetUserResponse | null>(null);
  const [stats, setStats] = useState<GetUserWorkoutStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [copySelectOpen, setCopySelectOpen] = useState(false);
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const userId = localStorage.getItem("userId");
        if (!userId) return;
        const [userRes, statsRes] = await Promise.all([
          fetchUser(userId),
          getUserStats(userId),
        ]);
        setUser(userRes);
        setStats(statsRes);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleCreateWorkout = async (workoutData: Partial<Workout>) => {
    if (user && workoutData.name) {
      const today = new Date();
      const dateStr = today.toISOString().slice(0, 10);
      try {
        const newWorkout = await createWorkout({
          date: dateStr,
          userId: user.userId,
          name: workoutData.name,
        });
        router.push(`/workouts?workoutId=${newWorkout.id}`);
      } catch {}
    }
  };

  const handleCopyWorkoutFromPrevious = async (
    copyData: CopyWorkoutRequest,
  ) => {
    try {
      const result = await copyWorkout(copyData);
      router.push(`/workouts?workoutId=${result.newWorkoutId}`);
    } catch {}
  };

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        mx: "auto",
        minHeight: 600,
        borderRadius: 4,
        background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.accent.light}33 100%)`,
        boxShadow: `0 8px 32px ${colors.primary.main}22`,
        p: { xs: 2, sm: 4 },
        position: "relative",
        overflow: "hidden",
        mt: { xs: 2, md: 4 },
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: 200,
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: colors.primary.dark,
              letterSpacing: 1,
              textShadow: `0 2px 8px ${colors.primary.light}22`,

              fontSize: { xs: "1.75rem", sm: "2.125rem" },
            }}
          >
            {user ? `Welcome Back, ${user.username}!` : "Welcome to Gym Bros!"}
          </Typography>

          <Typography
            sx={{
              color: colors.primary.dark,
              fontWeight: 700,
              fontSize: { xs: "0.98rem", sm: "1.58rem" },
              mb: 2,
            }}
          >
            &quot;{motivationQuote}&quot;
          </Typography>

          <ProfileHeaderCard
            name={user?.name || "Gym Bro"}
            username={user?.username || "gymbro"}
            email={user?.email || "gymbro@example.com"}
            avatarSrc="/pp.jpg"
          />

          <HomeActionButtons
            onStartNewWorkout={() => setAddModalOpen(true)}
            onCopyPreviousWorkout={() => setCopySelectOpen(true)}
          />
          <HomeStatsGrid stats={stats} user={user} />
          <WorkoutModal
            open={addModalOpen}
            mode="add"
            onClose={() => setAddModalOpen(false)}
            onSubmit={async (workoutData: Partial<Workout>) => {
              await handleCreateWorkout(workoutData);
              setAddModalOpen(false);
            }}
          />
          <PreviousWorkoutSelectorModal
            open={copySelectOpen}
            userId={user?.userId ?? ""}
            onClose={() => setCopySelectOpen(false)}
            onSubmit={handleCopyWorkoutFromPrevious}
          />
        </>
      )}
    </Box>
  );
}
