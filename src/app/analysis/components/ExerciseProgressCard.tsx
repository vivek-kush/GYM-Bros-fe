import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import colors from "@/theme/colors";
import { formatDisplayDate } from "@/utils/formatDate";
import type { ExerciseProgressItem } from "@/api/types";

interface ExerciseProgressCardProps {
  exerciseProgress: ExerciseProgressItem[];
  selectedExerciseId: string;
  onSelectExercise: (exerciseId: string) => void;
  selectedExercise?: ExerciseProgressItem;
  exerciseSetComparison?: {
    metricType: "reps" | "count" | "duration";
    sessions: Array<{
      date: string;
      sets: Array<{ weight?: number; metricValue: number }>;
    }>;
  } | null;
}

export default function ExerciseProgressCard({
  exerciseProgress,
  selectedExerciseId,
  onSelectExercise,
  selectedExercise,
  exerciseSetComparison,
}: ExerciseProgressCardProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [isExercisePickerOpen, setIsExercisePickerOpen] = useState(false);
  const [exerciseSearch, setExerciseSearch] = useState("");
  const [bodyPartFilter, setBodyPartFilter] = useState("all");

  const sessions = exerciseSetComparison?.sessions ?? [];
  const metricType = exerciseSetComparison?.metricType ?? "reps";
  const latestSession = sessions[0];
  const previousSession = sessions[1];

  const bodyPartOptions = useMemo(
    () =>
      Array.from(new Set(exerciseProgress.map((item) => item.bodyPart))).sort(),
    [exerciseProgress],
  );

  const filteredExercises = useMemo(() => {
    const term = exerciseSearch.trim().toLowerCase();
    return exerciseProgress.filter((item) => {
      const matchesBodyPart =
        bodyPartFilter === "all" ? true : item.bodyPart === bodyPartFilter;
      const matchesText =
        !term ||
        item.exerciseName.toLowerCase().includes(term) ||
        item.bodyPart.toLowerCase().replaceAll("_", " ").includes(term);
      return matchesBodyPart && matchesText;
    });
  }, [exerciseProgress, bodyPartFilter, exerciseSearch]);

  const prettyBodyPart = (bodyPart: string) =>
    bodyPart
      .replaceAll("_", " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

  const average = (values: number[]) => {
    if (!values.length) return null;
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  };

  const latestAvgWeight = average(
    latestSession?.sets
      .map((set) => set.weight)
      .filter((value): value is number => typeof value === "number") ?? [],
  );
  const previousAvgWeight = average(
    previousSession?.sets
      .map((set) => set.weight)
      .filter((value): value is number => typeof value === "number") ?? [],
  );
  const latestAvgReps = average(
    latestSession?.sets.map((set) => set.metricValue) ?? [],
  );
  const previousAvgReps = average(
    previousSession?.sets.map((set) => set.metricValue) ?? [],
  );

  const weightDelta =
    latestAvgWeight !== null && previousAvgWeight !== null
      ? latestAvgWeight - previousAvgWeight
      : null;
  const repsDelta =
    latestAvgReps !== null && previousAvgReps !== null
      ? latestAvgReps - previousAvgReps
      : null;

  const deltaText = (value: number | null, unit: string) => {
    if (value === null) return "-";
    if (value === 0) return `0 ${unit}`;
    return `${value > 0 ? "+" : ""}${value.toFixed(1)} ${unit}`;
  };

  const maxSetCount = sessions.length
    ? Math.max(...sessions.map((session) => session.sets.length))
    : 0;

  const maxComparisonReps = sessions.length
    ? Math.max(
        ...sessions.flatMap((session) =>
          session.sets.map((set) => set.metricValue),
        ),
      )
    : 0;

  const metricLabel =
    metricType === "duration"
      ? "Duration"
      : metricType === "count"
        ? "Count"
        : "Reps";

  const formatDuration = (seconds: number) => {
    const safeSeconds = Math.max(0, Math.round(seconds));
    const minutes = Math.floor(safeSeconds / 60);
    const remSeconds = safeSeconds % 60;
    return `${minutes}:${String(remSeconds).padStart(2, "0")}`;
  };

  const formatMetricValue = (value: number | null) => {
    if (value === null) return "-";
    if (metricType === "duration") return formatDuration(value);
    return value.toFixed(1);
  };

  const metricUnit =
    metricType === "duration"
      ? "sec"
      : metricType === "count"
        ? "count"
        : "reps";

  const formatMetricNumber = (value: number) => {
    if (metricType === "duration") return formatDuration(value);
    if (metricType === "count") return String(Math.round(value));
    return value.toFixed(1);
  };

  const maxMetricInSets = sessions.length
    ? Math.max(
        ...sessions.flatMap((session) =>
          session.sets.map((set) => set.metricValue),
        ),
      )
    : null;

  const maxWeightInSets = (() => {
    const allWeights = sessions.flatMap((session) =>
      session.sets
        .map((set) => set.weight)
        .filter((value): value is number => typeof value === "number"),
    );
    return allWeights.length ? Math.max(...allWeights) : null;
  })();

  const bestWeightBySet = Array.from({ length: maxSetCount }, (_, setIndex) => {
    let bestEntry: { weight: number; metricValue: number } | null = null;

    for (const session of sessions) {
      const set = session.sets[setIndex];
      if (!set || typeof set.weight !== "number") continue;

      if (
        !bestEntry ||
        set.weight > bestEntry.weight ||
        (set.weight === bestEntry.weight &&
          set.metricValue > bestEntry.metricValue)
      ) {
        bestEntry = {
          weight: set.weight,
          metricValue: set.metricValue,
        };
      }
    }

    return {
      setNumber: setIndex + 1,
      weight: bestEntry?.weight ?? null,
      metricValue: bestEntry?.metricValue ?? null,
    };
  });

  const weightScale = colors.glossy.weightScale;
  const allSetWeights = sessions.flatMap((session) =>
    session.sets
      .map((set) => set.weight)
      .filter((value): value is number => typeof value === "number"),
  );
  const minWeightInSets = allSetWeights.length
    ? Math.min(...allSetWeights)
    : null;

  const resolveWeightShade = (weight?: number) => {
    if (typeof weight !== "number" || !weightScale.length) {
      return colors.grey[400];
    }
    if (
      minWeightInSets === null ||
      maxWeightInSets === null ||
      maxWeightInSets <= minWeightInSets
    ) {
      return weightScale[Math.floor((weightScale.length - 1) / 2)];
    }

    const ratio =
      (weight - minWeightInSets) / (maxWeightInSets - minWeightInSets);
    const clampedRatio = Math.max(0, Math.min(1, ratio));
    const shadeIndex = Math.round(clampedRatio * (weightScale.length - 1));
    return weightScale[shadeIndex];
  };

  const sessionVolumes = sessions.map((session) => {
    const total = session.sets.reduce((sum, set) => {
      if (metricType === "reps") {
        const weight = typeof set.weight === "number" ? set.weight : 0;
        return sum + weight * set.metricValue;
      }
      return sum + set.metricValue;
    }, 0);

    return {
      date: session.date,
      total,
    };
  });

  const maxSessionVolume = sessionVolumes.length
    ? Math.max(...sessionVolumes.map((session) => session.total))
    : 0;

  const volumeLabel =
    metricType === "reps"
      ? "Volume (kg x reps)"
      : metricType === "duration"
        ? "Total Duration"
        : "Total Count";

  const formatVolumeValue = (value: number) => {
    if (metricType === "duration") return formatDuration(value);
    if (metricType === "count") return String(Math.round(value));
    return value.toFixed(1);
  };

  return (
    <Box
      sx={{
        bgcolor: colors.background.paper,
        borderRadius: 3,
        p: { xs: 1.5, sm: 3 },
        boxShadow: `0 4px 18px ${colors.primary.main}18`,
        border: `1px solid ${colors.primary.light}44`,
      }}
    >
      <Typography
        variant="h6"
        sx={{ color: colors.primary.dark, fontWeight: 700, mb: 1.2 }}
      >
        Exercise Progress
      </Typography>

      <Button
        variant="outlined"
        onClick={() => setIsExercisePickerOpen(true)}
        sx={{
          justifyContent: "space-between",
          textTransform: "none",
          mb: 1.2,
          borderColor: `${colors.primary.light}88`,
          color: colors.text.primary,
          fontWeight: 600,
          px: 1.5,
          py: 1,
        }}
        fullWidth
      >
        {selectedExercise
          ? `Exercise: ${selectedExercise.exerciseName}`
          : "Select Exercise"}
      </Button>

      <Dialog
        open={isExercisePickerOpen}
        onClose={() => setIsExercisePickerOpen(false)}
        fullWidth
        fullScreen={isMobile}
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: 700, color: colors.primary.dark }}>
          Select Exercise
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "grid", gap: 1.2, mt: 0.4 }}>
            <TextField
              label="Search exercise"
              value={exerciseSearch}
              onChange={(e) => setExerciseSearch(e.target.value)}
              placeholder="Type exercise name"
              size="small"
              fullWidth
            />

            <TextField
              select
              label="Body Part"
              value={bodyPartFilter}
              onChange={(e) => setBodyPartFilter(e.target.value)}
              size="small"
              fullWidth
            >
              <MenuItem value="all">All Body Parts</MenuItem>
              {bodyPartOptions.map((bodyPart) => (
                <MenuItem key={bodyPart} value={bodyPart}>
                  {prettyBodyPart(bodyPart)}
                </MenuItem>
              ))}
            </TextField>

            <Box
              sx={{
                maxHeight: 320,
                overflowY: "auto",
                border: `1px solid ${colors.primary.light}44`,
                borderRadius: 2,
                p: 0.8,
                display: "flex",
                flexDirection: "column",
                gap: 0.6,
              }}
            >
              {filteredExercises.length ? (
                filteredExercises.map((item) => {
                  const isActive = item.exerciseId === selectedExerciseId;
                  return (
                    <Button
                      key={item.exerciseId}
                      variant={isActive ? "contained" : "outlined"}
                      onClick={() => {
                        onSelectExercise(item.exerciseId);
                        setIsExercisePickerOpen(false);
                      }}
                      sx={{
                        justifyContent: "space-between",
                        textTransform: "none",
                        px: 1.2,
                        py: 0.8,
                        borderColor: `${colors.primary.light}77`,
                      }}
                    >
                      <Typography
                        sx={{ fontWeight: 600, textAlign: "left", minWidth: 0 }}
                        noWrap
                      >
                        {item.exerciseName}
                      </Typography>
                      <Typography sx={{ fontSize: "0.8rem", ml: 1 }} noWrap>
                        {prettyBodyPart(item.bodyPart)}
                      </Typography>
                    </Button>
                  );
                })
              ) : (
                <Typography sx={{ color: colors.text.secondary, p: 1 }}>
                  No exercise matches your search.
                </Typography>
              )}
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      {selectedExercise ? (
        <Typography sx={{ color: colors.text.secondary, mb: 1.1 }}>
          {selectedExercise.exerciseName} (
          {prettyBodyPart(selectedExercise.bodyPart)})
        </Typography>
      ) : null}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" },
          gap: 1,
          mb: 1.2,
        }}
      >
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Previous Avg Weight
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {previousAvgWeight !== null
              ? `${previousAvgWeight.toFixed(1)} kg`
              : "-"}
          </Typography>
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Latest Avg Weight
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {latestAvgWeight !== null
              ? `${latestAvgWeight.toFixed(1)} kg`
              : "-"}
          </Typography>
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Previous Avg {metricLabel}
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {formatMetricValue(previousAvgReps)}
          </Typography>
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Latest Avg {metricLabel}
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {formatMetricValue(latestAvgReps)}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          borderRadius: 2,
          border: `1px solid ${colors.primary.light}44`,
          bgcolor: `${colors.primary.light}12`,
          p: 1.2,
          mb: 1.2,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 1,
        }}
      >
        <Typography sx={{ color: colors.text.primary, fontWeight: 600 }}>
          Weight Change vs Previous: {deltaText(weightDelta, "kg")}
        </Typography>
        <Typography sx={{ color: colors.text.primary, fontWeight: 600 }}>
          {metricLabel} Change vs Previous: {deltaText(repsDelta, metricUnit)}
        </Typography>
      </Box>

      <Box
        sx={{
          borderRadius: 2,
          border: `1px solid ${colors.primary.light}44`,
          bgcolor: colors.background.paper,
          p: { xs: 1.8, sm: 2.2 },
          mb: 1.2,
        }}
      >
        <Typography
          variant="h6"
          sx={{ color: colors.primary.dark, fontWeight: 700, mb: 0.6 }}
        >
          Last 4 Workouts Set-wise {metricLabel} Comparison
        </Typography>
        <Typography
          sx={{ color: colors.text.secondary, fontSize: "0.95rem", mb: 1.4 }}
        >
          {metricLabel} at each set across your most recent sessions for this
          exercise.
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.8,
            mb: 1,
            flexWrap: "wrap",
          }}
        >
          <Typography
            sx={{ fontSize: "0.84rem", color: colors.text.secondary }}
          >
            Weight Shade:
          </Typography>
          <Box
            sx={{
              width: 18,
              height: 10,
              borderRadius: 999,
              bgcolor: weightScale[0],
              border: `1px solid ${colors.primary.light}33`,
            }}
          />
          <Typography sx={{ fontSize: "0.8rem", color: colors.text.secondary }}>
            Lighter
          </Typography>
          <Box
            sx={{
              width: 72,
              height: 8,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${weightScale[0]} 0%, ${weightScale[weightScale.length - 1]} 100%)`,
              border: `1px solid ${colors.primary.light}22`,
            }}
          />
          <Typography sx={{ fontSize: "0.8rem", color: colors.text.secondary }}>
            Heavier
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 0.8, sm: 1.2 },
            mb: 1.2,
          }}
        >
          {sessions.map((session, idx) => (
            <Box
              key={`${session.date}-${idx}`}
              sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
            >
              <Box
                sx={{
                  width: 14,
                  height: 14,
                  borderRadius: 0.8,
                  bgcolor: `${colors.primary.light}88`,
                  boxShadow: `0 1px 4px ${colors.primary.main}22`,
                }}
              />
              <Typography
                sx={{ fontSize: "0.88rem", color: colors.text.secondary }}
              >
                {formatDisplayDate(session.date)}
              </Typography>
            </Box>
          ))}
        </Box>

        {maxSetCount > 0 ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
            {Array.from({ length: maxSetCount }, (_, index) => index).map(
              (setIndex) => {
                const series = sessions.map((session) => {
                  const matchedSet = session.sets[setIndex];
                  return {
                    date: session.date,
                    metricValue: matchedSet?.metricValue ?? 0,
                    weight: matchedSet?.weight,
                  };
                });

                return (
                  <Box key={`set-${setIndex + 1}`}>
                    <Typography
                      sx={{
                        fontSize: "1rem",
                        color: colors.text.primary,
                        fontWeight: 600,
                        mb: 0.4,
                      }}
                    >
                      Set {setIndex + 1}
                    </Typography>

                    {series.map((point, idx) => {
                      const width =
                        maxComparisonReps > 0
                          ? (point.metricValue / maxComparisonReps) * 100
                          : 0;
                      const barColor = resolveWeightShade(point.weight);
                      return (
                        <Box
                          key={`${point.date}-${idx}`}
                          sx={{
                            display: "grid",
                            gridTemplateColumns: {
                              xs: "1fr",
                              sm: "150px 1fr 44px",
                              md: "190px 1fr 44px",
                            },
                            gap: 1,
                            mb: idx === series.length - 1 ? 0 : 0.35,
                            borderRadius: 1,
                            transition: `background ${colors.glossy.motion}`,
                            "&:hover": {
                              background: `${colors.primary.light}14`,
                            },
                          }}
                        >
                          <Typography
                            sx={{
                              color: colors.text.secondary,
                              fontSize: "0.9rem",
                            }}
                          >
                            {formatDisplayDate(point.date)}
                            {typeof point.weight === "number"
                              ? ` (${point.weight} kg)`
                              : " (-)"}
                          </Typography>
                          <Box
                            sx={{
                              height: 14,
                              borderRadius: 999,
                              bgcolor: `${colors.primary.light}26`,
                              overflow: "hidden",
                              minWidth: 0,
                            }}
                          >
                            <Box
                              sx={{
                                height: "100%",
                                width: `${Math.max(width, point.metricValue ? 6 : 0)}%`,
                                background: `linear-gradient(180deg, ${barColor} 0%, ${barColor}CC 100%)`,
                                boxShadow: `${colors.glossy.barInsetShine}, 0 1px 6px ${barColor}55`,
                                position: "relative",
                                transition: `filter ${colors.glossy.motion}, transform ${colors.glossy.motion}`,
                                "&:hover": {
                                  filter: "brightness(1.05)",
                                  transform: "translateY(-0.5px)",
                                },
                                "&::after": {
                                  content: '""',
                                  position: "absolute",
                                  inset: 0,
                                  borderRadius: 999,
                                  background: colors.glossy.barReflect,
                                  pointerEvents: "none",
                                },
                              }}
                            />
                          </Box>
                          <Typography
                            sx={{
                              color: colors.text.primary,
                              fontSize: "0.92rem",
                              fontWeight: 700,
                              justifySelf: { xs: "end", sm: "start" },
                            }}
                          >
                            {metricType === "duration"
                              ? formatDuration(point.metricValue)
                              : point.metricValue}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>
                );
              },
            )}
          </Box>
        ) : (
          <Typography sx={{ color: colors.text.secondary }}>
            Not enough set history for this exercise yet.
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          borderRadius: 2,
          border: `1px solid ${colors.primary.light}44`,
          bgcolor: colors.background.paper,
          p: { xs: 1.8, sm: 2.2 },
          mb: 1.2,
        }}
      >
        <Typography
          variant="h6"
          sx={{ color: colors.primary.dark, fontWeight: 700, mb: 0.6 }}
        >
          Last 4 Workouts Volume Comparison
        </Typography>
        <Typography
          sx={{ color: colors.text.secondary, fontSize: "0.95rem", mb: 1.2 }}
        >
          {volumeLabel} across your latest sessions for this exercise.
        </Typography>

        {sessionVolumes.length ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
            {sessionVolumes.map((session, idx) => {
              const width =
                maxSessionVolume > 0
                  ? (session.total / maxSessionVolume) * 100
                  : 0;
              const volumeColor =
                colors.glossy.chart[idx % colors.glossy.chart.length];

              return (
                <Box
                  key={`${session.date}-${idx}`}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "150px 1fr 90px",
                      md: "190px 1fr 110px",
                    },
                    gap: 1,
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{ color: colors.text.secondary, fontSize: "0.9rem" }}
                  >
                    {formatDisplayDate(session.date)}
                  </Typography>
                  <Box
                    sx={{
                      height: 14,
                      borderRadius: 999,
                      bgcolor: `${colors.primary.light}26`,
                      overflow: "hidden",
                      minWidth: 0,
                    }}
                  >
                    <Box
                      sx={{
                        height: "100%",
                        width: `${Math.max(width, session.total ? 6 : 0)}%`,
                        background: `linear-gradient(180deg, ${volumeColor} 0%, ${volumeColor}CC 100%)`,
                        boxShadow: `${colors.glossy.barInsetShine}, 0 1px 6px ${volumeColor}55`,
                        position: "relative",
                        "&::after": {
                          content: '""',
                          position: "absolute",
                          inset: 0,
                          borderRadius: 999,
                          background: colors.glossy.barReflect,
                          pointerEvents: "none",
                        },
                      }}
                    />
                  </Box>
                  <Typography
                    sx={{
                      color: colors.text.primary,
                      fontSize: "0.92rem",
                      fontWeight: 700,
                      justifySelf: { xs: "end", sm: "start" },
                    }}
                  >
                    {formatVolumeValue(session.total)}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        ) : (
          <Typography sx={{ color: colors.text.secondary }}>
            Not enough session history to compute volume yet.
          </Typography>
        )}
      </Box>

      <Divider sx={{ mb: 1.2 }} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(3, 1fr)",
            lg: "repeat(6, 1fr)",
          },
          gap: 1,
        }}
      >
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Max Weight
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {maxWeightInSets !== null
              ? `${maxWeightInSets.toFixed(1)} kg`
              : typeof selectedExercise?.maxWeight === "number" &&
                  selectedExercise.maxWeight > 0
                ? `${selectedExercise.maxWeight.toFixed(1)} kg`
                : "-"}
          </Typography>
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Max {metricLabel}
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {maxMetricInSets !== null && maxMetricInSets > 0
              ? formatMetricNumber(maxMetricInSets)
              : metricType === "reps" &&
                  typeof selectedExercise?.maxReps === "number" &&
                  selectedExercise.maxReps > 0
                ? formatMetricNumber(selectedExercise.maxReps)
                : "-"}
          </Typography>
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Weight Progress
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {typeof selectedExercise?.weightProgress === "number"
              ? selectedExercise.weightProgress.toFixed(1)
              : "-"}
          </Typography>
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            {metricLabel} Progress
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {typeof selectedExercise?.repsProgress === "number"
              ? selectedExercise.repsProgress.toFixed(1)
              : "-"}
          </Typography>
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Best Set Weights
          </Typography>
          {bestWeightBySet.length ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.2 }}>
              {bestWeightBySet.map((entry) => (
                <Typography
                  key={entry.setNumber}
                  sx={{ fontSize: "0.82rem", fontWeight: 700 }}
                >
                  Set {entry.setNumber}:{" "}
                  {entry.weight !== null
                    ? `${entry.weight.toFixed(1)} kg (${entry.metricValue !== null ? `${formatMetricNumber(entry.metricValue)} ${metricUnit}` : "-"})`
                    : "-"}
                </Typography>
              ))}
            </Box>
          ) : (
            <Typography sx={{ fontWeight: 700 }}>-</Typography>
          )}
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Last Workout
          </Typography>
          <Typography sx={{ fontWeight: 700 }}>
            {formatDisplayDate(
              latestSession?.date || selectedExercise?.lastWorkoutDate,
            )}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
