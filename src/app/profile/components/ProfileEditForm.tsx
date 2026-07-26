import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import type { ProfileFormState } from "./types";

interface ProfileEditFormProps {
  form: ProfileFormState;
  showFeetInches: boolean;
  saving: boolean;
  joinedDate: string;
  age: string;
  bmi: string;
  heightFeetInches: string;
  onFieldChange: (field: keyof ProfileFormState, value: string) => void;
  onToggleFeetInches: () => void;
  onCancel: () => void;
  onSave: () => void;
}

export default function ProfileEditForm({
  form,
  showFeetInches,
  saving,
  joinedDate,
  age,
  bmi,
  heightFeetInches,
  onFieldChange,
  onToggleFeetInches,
  onCancel,
  onSave,
}: ProfileEditFormProps) {
  return (
    <>
      <TextField
        label="Name"
        value={form.name}
        onChange={(e) => onFieldChange("name", e.target.value)}
        fullWidth
      />
      <TextField
        label="Username"
        value={form.username}
        onChange={(e) => onFieldChange("username", e.target.value)}
        fullWidth
      />

      <TextField
        label="Email"
        type="email"
        value={form.email}
        onChange={(e) => onFieldChange("email", e.target.value)}
        fullWidth
      />
      <TextField
        label="Date of Birth"
        type="date"
        value={form.dateOfBirth}
        onChange={(e) => onFieldChange("dateOfBirth", e.target.value)}
        fullWidth
        InputLabelProps={{ shrink: true }}
        sx={{
          "& input[type='date']": {
            cursor: "pointer",
            colorScheme: "light",
          },
          "& input[type='date']::-webkit-calendar-picker-indicator": {
            cursor: "pointer",
          },
        }}
      />

      <TextField label="Age" value={age} fullWidth disabled />
      <TextField
        label="Weight (kg)"
        type="number"
        value={form.weight}
        onChange={(e) => onFieldChange("weight", e.target.value)}
        fullWidth
      />

      <TextField
        label="Height (cm)"
        type="number"
        value={form.height}
        onChange={(e) => onFieldChange("height", e.target.value)}
        fullWidth
      />
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <Button
          variant="outlined"
          onClick={onToggleFeetInches}
          sx={{
            alignSelf: "flex-start",
            fontSize: { xs: "0.75rem", sm: "0.875rem" },
            px: { xs: 1.2, sm: 1.8 },
            py: { xs: 0.6, sm: 0.9 },
            borderColor: colors.accent.main,
            color: colors.accent.dark,
            "&:hover": {
              borderColor: colors.accent.dark,
              background: `${colors.accent.light}20`,
            },
          }}
        >
          {showFeetInches ? "Hide Ft/In" : "Show Ft/In"}
        </Button>
        {showFeetInches ? (
          <Typography sx={{ color: colors.text.secondary }}>
            Height: {heightFeetInches}
          </Typography>
        ) : null}
      </Box>

      <TextField label="Joined" value={joinedDate} fullWidth disabled />
      <TextField label="BMI" value={bmi} fullWidth disabled />

      <Box
        sx={{
          gridColumn: { xs: "1", sm: "1 / -1" },
          mt: 1,
          display: "flex",
          gap: 1,
          justifyContent: "space-between",
        }}
      >
        <Button
          variant="outlined"
          onClick={onCancel}
          sx={{
            fontSize: { xs: "0.78rem", sm: "0.9rem" },
            px: { xs: 1.3, sm: 2 },
            py: { xs: 0.7, sm: 1 },
            borderColor: colors.accent.main,
            color: colors.accent.dark,
            "&:hover": {
              borderColor: colors.accent.dark,
              background: `${colors.accent.light}20`,
            },
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onSave}
          disabled={saving}
          sx={{
            background: colors.accent.main,
            color: colors.accent.contrastText,
            fontWeight: 700,
            fontSize: { xs: "0.78rem", sm: "0.9rem" },
            px: { xs: 1.5, sm: 3 },
            py: { xs: 0.8, sm: 1 },
            "&:hover": {
              background: colors.accent.dark,
            },
          }}
        >
          {saving ? "Saving..." : "Save"}
        </Button>
      </Box>
    </>
  );
}
