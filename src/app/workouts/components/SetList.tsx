import { SetEntity, ExerciseType } from "@/api/types";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import { IconDumbbell, IconClock, Icon123 } from "@tabler/icons-react";
import { formatDuration } from "./setHelpers";

interface SetListProps {
  sets: SetEntity[];
  exerciseType: ExerciseType;
}

export default function SetList({ sets, exerciseType }: SetListProps) {
  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: 1, pl: 1, mb: 0 }}
    >
      {sets.length === 0 && (
        <Typography variant="body2" color={colors.text.secondary}>
          No sets recorded.
        </Typography>
      )}
      {sets.map((set, idx) => {
        let icon = null;
        let main = null;
        let details = null;
        if (exerciseType === ExerciseType.WEIGHTS) {
          icon = (
            <IconDumbbell
              size={22}
              color={colors.primary.main}
              style={{ marginRight: 8 }}
            />
          );
          main = (
            <>
              <strong>Weight:</strong> {set.weight} kg
            </>
          );
          details = (
            <>
              <span style={{ marginLeft: 16 }}>
                <strong>Reps:</strong> {set.reps}
              </span>
            </>
          );
        } else if (exerciseType === ExerciseType.TIMING) {
          icon = (
            <IconClock
              size={22}
              color={colors.info.main}
              style={{ marginRight: 8 }}
            />
          );
          main = (
            <>
              <strong>Duration:</strong> {formatDuration(set.duration)}
            </>
          );
        } else if (exerciseType === ExerciseType.COUNTS) {
          icon = (
            <Icon123
              size={22}
              color={colors.info.main}
              style={{ marginRight: 8 }}
            />
          );
          main = (
            <>
              <strong>Count:</strong> {set.count}
            </>
          );
        } else {
          main = <>Unknown set type</>;
        }
        return (
          <Box
            key={set.id}
            sx={{
              display: "flex",
              alignItems: "center",
              background: colors.background.default,
              borderRadius: 2,
              boxShadow: `0 1px 4px ${colors.primary.light}11`,
              p: 1.2,
              mb: 0.5,
              minHeight: 38,
            }}
          >
            <Typography
              sx={{
                fontWeight: 600,
                color: colors.accent.main,
                minWidth: 28,
                mr: 1,
              }}
            >
              {idx + 1}.
            </Typography>
            {icon}
            <span style={{ fontSize: 15 }}>{main}</span>
            {details}
          </Box>
        );
      })}
    </Box>
  );
}
