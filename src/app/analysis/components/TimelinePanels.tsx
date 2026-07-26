import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import colors from "@/theme/colors";
import TimelineBars from "./TimelineBars";
import type {
  BodyPartAnalysisItem,
  ExerciseBodyPart,
  ExerciseProgressItem,
  GetBodyPartSetTimelineResponse,
  GetExerciseSetTimelineResponse,
} from "@/api/types";

interface TimelinePanelsProps {
  bodyParts: BodyPartAnalysisItem[];
  selectedBodyPart: ExerciseBodyPart | "";
  onSelectBodyPart: (value: ExerciseBodyPart) => void;
  bodyPartTimeline: GetBodyPartSetTimelineResponse | null;
  exerciseProgress: ExerciseProgressItem[];
  selectedExerciseId: string;
  onSelectExercise: (exerciseId: string) => void;
  exerciseTimeline: GetExerciseSetTimelineResponse | null;
}

export default function TimelinePanels({
  bodyParts,
  selectedBodyPart,
  onSelectBodyPart,
  bodyPartTimeline,
  exerciseProgress,
  selectedExerciseId,
  onSelectExercise,
  exerciseTimeline,
}: TimelinePanelsProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gap: 1.5,
      }}
    >
      <Box
        sx={{
          borderRadius: 2,
          border: `1px solid ${colors.primary.light}44`,
          p: { xs: 2, sm: 3 },
          bgcolor: colors.background.paper,
          boxShadow: `0 4px 18px ${colors.primary.main}18`,
        }}
      >
        <Typography
          variant="h6"
          sx={{ color: colors.primary.dark, fontWeight: 700, mb: 1 }}
        >
          Body Part Set Timeline
        </Typography>
        <TextField
          select
          label="Body Part"
          value={selectedBodyPart}
          onChange={(e) => onSelectBodyPart(e.target.value as ExerciseBodyPart)}
          fullWidth
          size="small"
          sx={{ mb: 1.2 }}
        >
          {bodyParts.map((part) => (
            <MenuItem key={part.bodyPart} value={part.bodyPart}>
              {part.bodyPart.replace("_", " ")}
            </MenuItem>
          ))}
        </TextField>

        <TimelineBars
          title="Sets Over Time"
          items={(bodyPartTimeline?.timeline ?? []).map((item) => ({
            date: item.date,
            value: item.totalSets,
          }))}
          accent={colors.primary.main}
        />
      </Box>

      <Box
        sx={{
          borderRadius: 2,
          border: `1px solid ${colors.primary.light}44`,
          p: { xs: 2, sm: 3 },
          bgcolor: colors.background.paper,
          boxShadow: `0 4px 18px ${colors.primary.main}18`,
        }}
      >
        <Typography
          variant="h6"
          sx={{ color: colors.primary.dark, fontWeight: 700, mb: 1 }}
        >
          Exercise Set Timeline
        </Typography>
        <TextField
          select
          label="Exercise"
          value={selectedExerciseId}
          onChange={(e) => onSelectExercise(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 1.2 }}
        >
          {exerciseProgress.map((exercise) => (
            <MenuItem key={exercise.exerciseId} value={exercise.exerciseId}>
              {exercise.exerciseName}
            </MenuItem>
          ))}
        </TextField>

        <TimelineBars
          title="Total Sets Over Time"
          items={(exerciseTimeline?.timeline ?? []).map((item) => ({
            date: item.date,
            value: item.totalSets,
          }))}
          accent={colors.accent.main}
        />

        <Box sx={{ mt: 1.2 }}>
          <TimelineBars
            title="Average Weight Over Time"
            items={(exerciseTimeline?.timeline ?? []).map((item) => ({
              date: item.date,
              value: Number(item.averageWeight.toFixed(1)),
            }))}
            accent={colors.primary.main}
          />
        </Box>

        <Box sx={{ mt: 1.2 }}>
          <TimelineBars
            title="Average Reps Over Time"
            items={(exerciseTimeline?.timeline ?? []).map((item) => ({
              date: item.date,
              value: Number(item.averageReps.toFixed(1)),
            }))}
            accent={colors.teal.main}
          />
        </Box>
      </Box>
    </Box>
  );
}
