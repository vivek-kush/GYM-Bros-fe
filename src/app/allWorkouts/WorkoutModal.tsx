/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import colors from "@/theme/colors";
import Typography from "@mui/material/Typography";
import type { Workout, WorkoutModalMode } from "@/api/types";

interface WorkoutModalProps {
  open: boolean;
  mode?: WorkoutModalMode;
  initialWorkout?: Workout;
  onClose: () => void;
  onSubmit?: (data: { name: string }) => void;
}

export default function WorkoutModal({
  open,
  mode = "add",
  initialWorkout = undefined,
  onClose,
  onSubmit,
}: WorkoutModalProps) {
  const [name, setName] = useState(initialWorkout?.name || "");
  // Date picker removed, only name is used

  useEffect(() => {
    setName(initialWorkout?.name || "");
  }, [initialWorkout, open]);

  // Date picker removed

  const getTitle = () => {
    if (mode === "add") return "Add New Workout";
    if (mode === "update") return "Update Workout";
    return "Workout";
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="workout-modal-title"
      aria-describedby="workout-modal-desc"
      sx={{
        zIndex: 1300,
        backgroundColor: `${colors.background.default}b3`,
        backdropFilter: "blur(2px)",
      }}
    >
      <Box
        sx={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "95vw", sm: 420 },
          maxWidth: 500,
          background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.cyan ? colors.cyan.light : colors.primary.light}22 100%)`,
          bgcolor: colors.background.paper,
          borderRadius: 12,
          boxShadow: `0 8px 32px ${colors.primary.main}22, 0 1.5px 0 ${colors.accent.main}11`,
          border: `2.5px solid ${colors.accent.light}`,
          p: { xs: 3, sm: 4 },
          minHeight: 320,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
          transition: "box-shadow 0.3s, border 0.3s",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          color={colors.primary.dark}
          sx={{ letterSpacing: 1, mb: 1, textAlign: "center" }}
        >
          {getTitle()}
        </Typography>
        <TextField
          label="Workout Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          sx={{
            background: colors.background.default,
            borderRadius: 2,
            input: {
              color: colors.text.primary,
              background: colors.background.default,
            },
            boxShadow: `0 1px 4px ${colors.primary.light}11`,
          }}
        />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: 2,
            width: "100%",
            justifyContent: "space-between",
          }}
        >
          <Button
            onClick={onClose}
            sx={{ color: colors.text.primary, fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => onSubmit?.({ name })}
            variant="contained"
            sx={{
              background: colors.primary.main,
              color: colors.primary.contrastText,
              fontWeight: 600,
              boxShadow: `0 2px 8px ${colors.primary.main}11`,
              "&:hover": {
                background: colors.primary.dark,
              },
            }}
            disabled={!name}
          >
            {mode === "add" && "Add Workout"}
            {mode === "update" && "Update Workout"}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
