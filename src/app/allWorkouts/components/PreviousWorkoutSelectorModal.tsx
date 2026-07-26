import { useEffect, useState } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import colors from "@/theme/colors";
import { formatDisplayDate } from "@/utils/formatDate";
import { fetchWorkouts } from "@/api/workout";
import type { CopyWorkoutRequest, Workout } from "@/api/types";

interface PreviousWorkoutSelectorModalProps {
  open: boolean;
  userId: string;
  onClose: () => void;
  onSubmit: (data: CopyWorkoutRequest) => void | Promise<void>;
}

export default function PreviousWorkoutSelectorModal({
  open,
  userId,
  onClose,
  onSubmit,
}: PreviousWorkoutSelectorModalProps) {
  const [loadingWorkouts, setLoadingWorkouts] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [selectedWorkoutId, setSelectedWorkoutId] = useState("");
  const [newWorkoutName, setNewWorkoutName] = useState("");

  useEffect(() => {
    if (!open || !userId) return;

    async function loadWorkouts() {
      setLoadingWorkouts(true);
      try {
        const fetched = await fetchWorkouts(userId);
        const sorted = [...fetched].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
        setWorkouts(sorted);
        const firstWorkout = sorted[0];
        setSelectedWorkoutId(firstWorkout?.id ?? "");
        setNewWorkoutName(firstWorkout?.name ?? "");
      } finally {
        setLoadingWorkouts(false);
      }
    }

    loadWorkouts();
  }, [open, userId]);

  const handleSelectedWorkoutChange = (workoutId: string) => {
    setSelectedWorkoutId(workoutId);
    const selected = workouts.find((workout) => workout.id === workoutId);
    if (selected) {
      setNewWorkoutName(selected.name);
    }
  };

  const handleConfirmCopy = async () => {
    const selected = workouts.find(
      (workout) => workout.id === selectedWorkoutId,
    );
    if (!selected || !newWorkoutName.trim()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        userId,
        date: selected.date,
        workoutId: selected.id,
        newDate: new Date().toISOString().slice(0, 10),
        newName: newWorkoutName.trim(),
      });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const loading = loadingWorkouts || submitting;

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="copy-workout-modal-title"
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
          width: { xs: "95vw", sm: 460 },
          maxWidth: 560,
          background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.accent.light}22 100%)`,
          bgcolor: colors.background.paper,
          borderRadius: 3,
          boxShadow: `0 8px 32px ${colors.primary.main}22`,
          border: `2px solid ${colors.accent.light}`,
          p: { xs: 3, sm: 4 },
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography
          id="copy-workout-modal-title"
          variant="h6"
          sx={{ color: colors.primary.dark, fontWeight: 700 }}
        >
          Select Previous Workout
        </Typography>
        <Typography sx={{ color: colors.text.secondary, fontSize: "0.9rem" }}>
          Choose any previous workout to copy into today.
        </Typography>
        <FormControl fullWidth>
          <InputLabel id="previous-workout-label">Previous Workout</InputLabel>
          <Select
            labelId="previous-workout-label"
            label="Previous Workout"
            value={selectedWorkoutId}
            onChange={(e) => handleSelectedWorkoutChange(e.target.value)}
          >
            {workouts.map((workout) => (
              <MenuItem key={workout.id} value={workout.id}>
                {`${workout.name} - ${formatDisplayDate(workout.date)}`}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="New Workout Name"
          value={newWorkoutName}
          onChange={(e) => setNewWorkoutName(e.target.value)}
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
            justifyContent: "space-between",
            alignItems: "center",
            mt: 1,
          }}
        >
          <Button
            onClick={onClose}
            sx={{ color: colors.text.primary, fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmCopy}
            disabled={
              loading ||
              !selectedWorkoutId ||
              workouts.length === 0 ||
              !newWorkoutName.trim()
            }
            sx={{
              background: colors.primary.main,
              color: colors.primary.contrastText,
              fontWeight: 600,
              boxShadow: `0 2px 8px ${colors.primary.main}11`,
              "&:hover": {
                background: colors.primary.dark,
              },
            }}
          >
            {loading ? "Copying..." : "Copy Workout"}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
