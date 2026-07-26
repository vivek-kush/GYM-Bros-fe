import { Exercise, ExerciseBodyPart, ExerciseType } from "@/api/types";
import { getBodyPartLabel, getExerciseTypeLabel } from "./exerciseLabelHelpers";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Button from "@mui/material/Button";
import { useState } from "react";
import colors from "@/theme/colors";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

interface SelectExerciseDialogProps {
  open: boolean;
  exercises: Exercise[];
  onSelect: (exercise: Exercise) => void;
  onClose: () => void;
}

export default function SelectExerciseDialog({
  open,
  exercises,
  onSelect,
  onClose,
}: SelectExerciseDialogProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [search, setSearch] = useState("");
  const [bodyPart, setBodyPart] = useState<string>("");
  const [type, setType] = useState<string>("");

  const filtered = exercises.filter((ex) => {
    return (
      (!search || ex.name.toLowerCase().includes(search.toLowerCase())) &&
      (!bodyPart || ex.bodyPart === bodyPart) &&
      (!type || ex.type === type)
    );
  });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={isMobile}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: { xs: 0, sm: 3 },
          background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.cyan.light}22 100%)`,
          bgcolor: colors.background.paper,
          boxShadow: `0 8px 32px ${colors.primary.main}22, 0 1.5px 0 ${colors.accent.main}11`,
          border: { xs: "none", sm: `2.5px solid ${colors.accent.light}` },
          p: { xs: 1.25, sm: 3 },
          minHeight: { xs: "100%", sm: 420 },
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          gap: 1,
        },
      }}
    >
      <DialogTitle
        sx={{
          p: { xs: 1.25, sm: 0 },
          fontWeight: 700,
          fontSize: { xs: 20, sm: 26 },
          color: colors.primary.dark,
          letterSpacing: 1,
          mb: 1,
          textAlign: "center",
        }}
      >
        Select Exercise
      </DialogTitle>

      <DialogContent sx={{ px: { xs: 1, sm: 0 }, pb: { xs: 1.5, sm: 1 } }}>
        <Box
          sx={{
            display: "flex",
            gap: 1.25,
            mb: 1.5,
            width: "100%",
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          <TextField
            label="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
            onChange={(e) => setBodyPart(e.target.value)}
            fullWidth={isMobile}
            sx={{
              minWidth: { xs: 0, sm: 120 },
              background: colors.background.default,
              borderRadius: 2,
              ".MuiSelect-select": {
                color: colors.text.primary,
                background: colors.background.default,
              },
              boxShadow: `0 1px 4px ${colors.primary.light}11`,
            }}
          >
            <MenuItem value="">All</MenuItem>
            {Object.values(ExerciseBodyPart).map((part) => (
              <MenuItem key={part} value={part}>
                {part.charAt(0).toUpperCase() + part.slice(1)}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            fullWidth={isMobile}
            sx={{
              minWidth: { xs: 0, sm: 120 },
              background: colors.background.default,
              borderRadius: 2,
              ".MuiSelect-select": {
                color: colors.text.primary,
                background: colors.background.default,
              },
              boxShadow: `0 1px 4px ${colors.primary.light}11`,
            }}
          >
            <MenuItem value="">All</MenuItem>
            {Object.values(ExerciseType).map((t) => (
              <MenuItem key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <List
          sx={{
            width: "100%",
            bgcolor: "transparent",
            borderRadius: 2,
            boxShadow: `0 1px 4px ${colors.primary.light}11`,
            overflowY: "auto",
            maxHeight: { xs: "calc(100dvh - 250px)", sm: 420 },
            pr: 0.5,
          }}
        >
          {filtered.map((ex) => (
            <ListItem key={ex.id} disablePadding>
              <ListItemButton
                onClick={() => onSelect(ex)}
                sx={{
                  borderRadius: 2,
                  mb: 1,
                  px: { xs: 1.25, sm: 1.5 },
                  py: { xs: 1.2, sm: 1 },
                  background: colors.background.default,
                  boxShadow: `0 1px 4px ${colors.primary.light}11`,
                  transition: "background 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    background: colors.primary.light + "22",
                    boxShadow: `0 2px 8px ${colors.primary.main}22`,
                  },
                }}
              >
                <ListItemText
                  primary={
                    <span
                      style={{ color: colors.primary.dark, fontWeight: 600 }}
                    >
                      {ex.name}
                    </span>
                  }
                  secondary={
                    <span style={{ color: colors.text.secondary }}>
                      {getBodyPartLabel(ex.bodyPart)} •{" "}
                      {getExerciseTypeLabel(ex.type)}
                    </span>
                  }
                />
              </ListItemButton>
            </ListItem>
          ))}
          {filtered.length === 0 && (
            <ListItem>
              <ListItemText
                primary={
                  <span style={{ color: colors.text.secondary }}>
                    No exercises found.
                  </span>
                }
              />
            </ListItem>
          )}
        </List>
      </DialogContent>

      <DialogActions
        sx={{
          position: { xs: "sticky", sm: "static" },
          bottom: 0,
          px: { xs: 1.5, sm: 0 },
          py: { xs: 1.25, sm: 0.5 },
          borderTop: `1px solid ${colors.divider}`,
          bgcolor: colors.background.paper,
        }}
      >
        <Button onClick={onClose} variant="outlined" fullWidth={isMobile}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
