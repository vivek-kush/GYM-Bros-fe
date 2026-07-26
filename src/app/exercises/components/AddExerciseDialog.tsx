import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { useState, useEffect } from "react";
import { ExerciseBodyPart, ExerciseType } from "@/api/types";
import colors from "@/theme/colors";

export interface AddExerciseDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (data: {
    name: string;
    bodyPart: ExerciseBodyPart;
    type: ExerciseType;
  }) => void;
  mode?: "add" | "edit";
  initialData?: {
    name: string;
    bodyPart: ExerciseBodyPart;
    type: ExerciseType;
  };
}

const bodyParts = Object.values(ExerciseBodyPart);
const types = Object.values(ExerciseType);

export default function AddExerciseDialog(props: AddExerciseDialogProps) {
  const { open, onClose, onAdd, initialData, mode = "add" } = props;
  const [name, setName] = useState(initialData?.name || "");
  const [bodyPart, setBodyPart] = useState<ExerciseBodyPart | "">(
    initialData?.bodyPart || "",
  );
  const [type, setType] = useState<ExerciseType | "">(initialData?.type || "");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName(initialData?.name || "");
    setBodyPart(initialData?.bodyPart || "");
    setType(initialData?.type || "");
  }, [initialData, open]);

  const handleAdd = () => {
    if (name && bodyPart && type) {
      onAdd({
        name,
        bodyPart: bodyPart as ExerciseBodyPart,
        type: type as ExerciseType,
      });
      setName("");
      setBodyPart("");
      setType("");
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="exercise-modal-title"
      aria-describedby="exercise-modal-desc"
      sx={{
        zIndex: 1300,
        backgroundColor: `${colors.background.default}b3`, // subtle overlay with alpha
        backdropFilter: "blur(2px)",
      }}
    >
      <Box
        sx={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "95vw", sm: 500 },
          maxWidth: 600,
          // Soft gradient using theme colors
          background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.cyan.light}22 100%)`,
          bgcolor: colors.background.paper,
          borderRadius: 12,
          boxShadow: `0 8px 32px ${colors.primary.main}22, 0 1.5px 0 ${colors.accent.main}11`,
          border: `2.5px solid ${colors.accent.light}`,
          p: { xs: 3, sm: 4 },
          minHeight: 420,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
          transition: "box-shadow 0.3s, border 0.3s",
        }}
      >
        <div
          style={{
            width: "100%",
            fontWeight: 700,
            fontSize: 28,
            // Try one of these for the title color:
            color: colors.primary.dark, // (1) Brand strong, readable
            letterSpacing: 1,
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          {mode === "edit" ? "Update Exercise" : "Add New Exercise"}
        </div>
        <TextField
          label="Name"
          value={name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setName(e.target.value)
          }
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
        <TextField
          select
          label="Body Part"
          value={bodyPart}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setBodyPart(e.target.value as ExerciseBodyPart)
          }
          fullWidth
          sx={{
            background: colors.background.default,
            borderRadius: 2,
            ".MuiSelect-select": {
              color: colors.text.primary,
              background: colors.background.default,
            },
            boxShadow: `0 1px 4px ${colors.primary.light}11`,
          }}
        >
          {bodyParts.map((part) => (
            <MenuItem key={part} value={part}>
              {part.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Type"
          value={type}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setType(e.target.value as ExerciseType)
          }
          fullWidth
          sx={{
            background: colors.background.default,
            borderRadius: 2,
            ".MuiSelect-select": {
              color: colors.text.primary,
              background: colors.background.default,
            },
            boxShadow: `0 1px 4px ${colors.primary.light}11`,
          }}
        >
          {types.map((t) => (
            <MenuItem key={t} value={t}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </MenuItem>
          ))}
        </TextField>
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
            onClick={handleAdd}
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
            disabled={!name || !bodyPart || !type}
          >
            {mode === "edit" ? "Update" : "Add"}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
