/* eslint-disable react-hooks/set-state-in-effect */
import { SetEntity, ExerciseType } from "@/api/types";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useState, useEffect } from "react";
import colors from "@/theme/colors";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

interface EditSetDialogProps {
  open: boolean;
  set: SetEntity | null;
  exerciseType: ExerciseType;
  onSave: (data: Partial<SetEntity>) => void;
  onClose: () => void;
}

export default function EditSetDialog({
  open,
  set,
  exerciseType,
  onSave,
  onClose,
}: EditSetDialogProps) {
  const [form, setForm] = useState<Partial<SetEntity>>({});
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    if (set) setForm(set);
    else setForm({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [set?.id]);

  const handleChange =
    (field: keyof SetEntity) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSave = () => {
    onSave(form);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={isMobile}
      maxWidth="xs"
      fullWidth
      scroll="paper"
      sx={{
        zIndex: 1300,
        "& .MuiPaper-root": {
          background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.cyan.light}22 100%)`,
          bgcolor: colors.background.paper,
          borderRadius: { xs: 0, sm: 3 },
          boxShadow: `0 8px 32px ${colors.primary.main}22, 0 1.5px 0 ${colors.accent.main}11`,
          border: { xs: "none", sm: `2.5px solid ${colors.accent.light}` },
          p: { xs: 1.25, sm: 3 },
          minHeight: { xs: "100%", sm: 320 },
          transition: "box-shadow 0.3s, border 0.3s",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontWeight: 700,
          fontSize: { xs: 19, sm: 24 },
          color: colors.primary.dark,
          letterSpacing: 1,
          mb: 0.5,
        }}
      >
        {set ? "Edit Set" : "Add Set"}
      </DialogTitle>
      <DialogContent sx={{ px: { xs: 1, sm: 3 }, pb: { xs: 10, sm: 2 } }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            mt: 1,
          }}
        >
          {exerciseType === ExerciseType.WEIGHTS && (
            <>
              <TextField
                label="Weight (kg)"
                type="number"
                value={form.weight ?? ""}
                onChange={handleChange("weight")}
                fullWidth
                margin="dense"
                inputProps={{ inputMode: "decimal" }}
                sx={{
                  background: colors.background.paper,
                }}
              />
              <TextField
                label="Reps"
                type="number"
                value={form.reps ?? ""}
                onChange={handleChange("reps")}
                fullWidth
                margin="dense"
                inputProps={{ inputMode: "numeric" }}
                sx={{
                  background: colors.background.paper,
                }}
              />
            </>
          )}
          {exerciseType === ExerciseType.TIMING && (
            <TextField
              label="Duration (seconds)"
              type="number"
              value={form.duration ?? ""}
              onChange={handleChange("duration")}
              fullWidth
              margin="dense"
              inputProps={{ inputMode: "numeric" }}
              sx={{
                background: colors.background.paper,
              }}
            />
          )}
          {exerciseType === ExerciseType.COUNTS && (
            <TextField
              label="Count"
              type="number"
              value={form.count ?? ""}
              onChange={handleChange("count")}
              fullWidth
              margin="dense"
              inputProps={{ inputMode: "numeric" }}
              sx={{
                background: colors.background.paper,
              }}
            />
          )}
        </Box>
      </DialogContent>
      <DialogActions
        sx={{
          position: { xs: "sticky", sm: "static" },
          bottom: 0,
          left: 0,
          right: 0,
          px: { xs: 2, sm: 1 },
          py: { xs: 1.5, sm: 1 },
          gap: 1,
          justifyContent: "space-between",
        }}
      >
        <Button
          onClick={onClose}
          variant="contained"
          fullWidth={isMobile}
          sx={{
            bgcolor: colors.accent.main,
            color: colors.text.inverse,
            "&:hover": {
              bgcolor: colors.accent.dark,
            },
          }}
        >
          Cancel
        </Button>
        <Button onClick={handleSave} variant="contained" fullWidth={isMobile}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
