import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import colors from "@/theme/colors";
import type { ExerciseProgressItem } from "@/api/types";

interface BodyPartExerciseBreakdownProps {
  exerciseProgress: ExerciseProgressItem[];
}

type PieSegment = {
  exerciseName: string;
  totalSets: number;
  percentage: number;
  color: string;
};

const palette = [...colors.glossy.chart];

export default function BodyPartExerciseBreakdown({
  exerciseProgress,
}: BodyPartExerciseBreakdownProps) {
  const [selectedBodyPart, setSelectedBodyPart] = useState("");

  const bodyPartOptions = useMemo(
    () =>
      Array.from(new Set(exerciseProgress.map((item) => item.bodyPart))).sort(),
    [exerciseProgress],
  );

  const activeBodyPart =
    bodyPartOptions.find((item) => item === selectedBodyPart) ||
    bodyPartOptions[0] ||
    "";

  const prettyBodyPart = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

  const bodyPartExercises = useMemo(
    () =>
      exerciseProgress
        .filter(
          (item) =>
            item.bodyPart === activeBodyPart &&
            Number.isFinite(item.totalSets) &&
            item.totalSets > 0,
        )
        .sort((a, b) => b.totalSets - a.totalSets),
    [exerciseProgress, activeBodyPart],
  );

  const { segments, pieBackground } = useMemo(() => {
    const totalSets = bodyPartExercises.reduce(
      (sum, item) => sum + item.totalSets,
      0,
    );

    const nextSegments = bodyPartExercises.map(
      (item, idx): PieSegment => ({
        exerciseName: item.exerciseName,
        totalSets: item.totalSets,
        percentage: totalSets > 0 ? (item.totalSets / totalSets) * 100 : 0,
        color: palette[idx % palette.length],
      }),
    );

    const pieStops = nextSegments.reduce(
      (acc, segment) => {
        const start = acc.cursor;
        const end = acc.cursor + segment.percentage;
        acc.stops.push(`${segment.color} ${start}% ${end}%`);
        return { stops: acc.stops, cursor: end };
      },
      { stops: [] as string[], cursor: 0 },
    ).stops;

    const background = pieStops.length
      ? `conic-gradient(${pieStops.join(", ")})`
      : `conic-gradient(${colors.grey[300]} 0% 100%)`;

    return { segments: nextSegments, pieBackground: background };
  }, [bodyPartExercises]);

  const topExercise = segments[0];

  return (
    <Box
      sx={{
        bgcolor: colors.background.paper,
        borderRadius: 3,
        p: { xs: 2, sm: 3 },
        boxShadow: `0 4px 18px ${colors.primary.main}18`,
        border: `1px solid ${colors.primary.light}44`,
      }}
    >
      <Typography
        variant="h6"
        sx={{ color: colors.primary.dark, fontWeight: 700, mb: 1.2 }}
      >
        Most Performed Exercises By Body Part
      </Typography>

      <TextField
        select
        label="Body Part"
        value={activeBodyPart}
        onChange={(event) => setSelectedBodyPart(event.target.value)}
        size="small"
        fullWidth
        sx={{ mb: 1.4 }}
      >
        {bodyPartOptions.map((bodyPart) => (
          <MenuItem key={bodyPart} value={bodyPart}>
            {prettyBodyPart(bodyPart)}
          </MenuItem>
        ))}
      </TextField>

      {segments.length ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "280px 1fr" },
            gap: 2,
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Box
              sx={{
                width: { xs: 240, sm: 260 },
                height: { xs: 240, sm: 260 },
                borderRadius: "50%",
                background: pieBackground,
                boxShadow: `0 12px 26px ${colors.primary.main}30, ${colors.glossy.pieInsetGlow}`,
                position: "relative",
                border: `1px solid ${colors.background.paper}`,
                transition: `transform ${colors.glossy.motion}, box-shadow ${colors.glossy.motion}`,
                "&:hover": {
                  transform: "scale(1.02)",
                  boxShadow: `0 14px 30px ${colors.primary.main}38, ${colors.glossy.pieInsetGlow}`,
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: colors.glossy.pieReflect,
                  pointerEvents: "none",
                },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: { xs: 54, sm: 58 },
                  borderRadius: "50%",
                  bgcolor: colors.background.paper,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  px: 1,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: colors.primary.dark,
                  }}
                >
                  Top Exercise
                  <br />
                  {topExercise?.exerciseName || "-"}
                  <br />
                  {topExercise ? `${topExercise.percentage.toFixed(1)}%` : ""}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: "grid", gap: 0.8 }}>
            {segments.map((segment) => (
              <Tooltip
                key={segment.exerciseName}
                title={`${segment.exerciseName} - ${segment.percentage.toFixed(1)}% (${segment.totalSets} sets)`}
                arrow
                slotProps={{
                  tooltip: {
                    sx: {
                      bgcolor: colors.glossy.tooltipBg,
                      color: colors.glossy.tooltipText,
                      fontSize: "0.78rem",
                      fontWeight: 600,
                    },
                  },
                  arrow: {
                    sx: {
                      color: colors.glossy.tooltipBg,
                    },
                  },
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "16px 1fr auto",
                    alignItems: "center",
                    gap: 1,
                    py: 0.2,
                    borderRadius: 1,
                    transition: `background ${colors.glossy.motion}`,
                    "&:hover": {
                      background: `${colors.primary.light}14`,
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      bgcolor: segment.color,
                    }}
                  />
                  <Typography
                    sx={{
                      color: colors.text.secondary,
                      fontSize: { xs: "0.82rem", sm: "0.88rem" },
                    }}
                  >
                    {segment.exerciseName}
                  </Typography>
                  <Typography
                    sx={{
                      color: colors.text.primary,
                      fontWeight: 700,
                      fontSize: { xs: "0.82rem", sm: "0.88rem" },
                    }}
                  >
                    {segment.percentage.toFixed(1)}% ({segment.totalSets})
                  </Typography>
                </Box>
              </Tooltip>
            ))}
          </Box>
        </Box>
      ) : (
        <Typography sx={{ color: colors.text.secondary }}>
          No exercise distribution data for this body part.
        </Typography>
      )}
    </Box>
  );
}
