import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import colors from "@/theme/colors";
import { IconCopy, IconPlus } from "@tabler/icons-react";

interface HomeActionButtonsProps {
  onStartNewWorkout: () => void;
  onCopyPreviousWorkout: () => void;
}

export default function HomeActionButtons({
  onStartNewWorkout,
  onCopyPreviousWorkout,
}: HomeActionButtonsProps) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: { xs: "wrap", sm: "nowrap" },
        gap: { xs: 1.25, sm: 2 },
        mb: { xs: 2, sm: 3 },
      }}
    >
      <Button
        variant="contained"
        startIcon={<IconPlus size={18} />}
        sx={{
          background: colors.accent.main,
          color: colors.accent.contrastText,
          boxShadow: `0 2px 8px ${colors.accent.main}33`,
          fontWeight: 600,
          fontSize: { xs: "0.82rem", sm: "0.92rem" },
          px: { xs: 1.75, sm: 3 },
          py: { xs: 1.15, sm: 2 },
          minWidth: { xs: "100%", sm: 180 },
          width: { xs: "100%", sm: "auto" },
          "&:hover": {
            background: colors.accent.dark,
          },
        }}
        onClick={onStartNewWorkout}
      >
        <Box component="span" sx={{ display: { xs: "inline", sm: "none" } }}>
          New Workout
        </Box>
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
          Start New Workout
        </Box>
      </Button>
      <Button
        variant="contained"
        startIcon={<IconCopy size={18} />}
        sx={{
          background: colors.accent.main,
          color: colors.accent.contrastText,
          boxShadow: `0 2px 8px ${colors.accent.main}33`,
          fontWeight: 600,
          fontSize: { xs: "0.82rem", sm: "0.92rem" },
          px: { xs: 1.75, sm: 3 },
          py: { xs: 1.15, sm: 2 },
          minWidth: { xs: "100%", sm: 200 },
          width: { xs: "100%", sm: "auto" },
          "&:hover": {
            background: colors.accent.dark,
          },
        }}
        onClick={onCopyPreviousWorkout}
      >
        <Box component="span" sx={{ display: { xs: "inline", sm: "none" } }}>
          Copy Workout
        </Box>
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
          Copy Previous Workout
        </Box>
      </Button>
    </Box>
  );
}
