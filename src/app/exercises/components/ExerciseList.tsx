/* eslint-disable react-hooks/set-state-in-effect */
import IconButton from "@mui/material/IconButton";
import { IconTrash } from "@tabler/icons-react";
import DeleteConfirmDialog from "@/app/common/components/DeleteConfirmDialog";
import { useEffect, useState } from "react";
import { deleteExercise } from "@/api/exercise";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import colors from "@/theme/colors";
import type { Exercise } from "@/api/types";
import { getBodyPartLabel, getExerciseTypeLabel } from "./exerciseLabelHelpers";

export interface ExerciseListProps {
  exercises: Exercise[];
  onEdit?: (exercise: Exercise) => void;
}

export default function ExerciseList({ exercises, onEdit }: ExerciseListProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [localExercises, setLocalExercises] = useState(exercises);

  useEffect(() => {
    setLocalExercises(exercises);
  }, [exercises]);

  const handleDeleteClick = (id: string) => {
    setPendingDeleteId(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    setDeleting(true);
    try {
      await deleteExercise(pendingDeleteId);
      setLocalExercises((prev) => prev.filter((e) => e.id !== pendingDeleteId));
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
      setPendingDeleteId(null);
    }
  };

  if (!localExercises.length) {
    return <Typography>No exercises found.</Typography>;
  }
  return (
    <>
      <Grid container spacing={2} alignItems="stretch">
        {localExercises.map((ex) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={3}
            key={ex.id}
            sx={{ display: "flex" }}
          >
            <Card
              sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                width: "100%",
                borderRadius: 3,
                bgcolor: colors.background.paper,
                border: `1px solid ${colors.primary.light}44`,
                boxShadow: `0 4px 18px ${colors.primary.main}18`,
                transition:
                  "transform 0.15s, box-shadow 0.15s, border-color 0.15s",
                cursor: "pointer",
                position: "relative",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: `0 8px 20px ${colors.primary.main}22`,
                  borderColor: `${colors.primary.main}77`,
                },
              }}
              onClick={() => onEdit && onEdit(ex)}
            >
              <CardContent
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 1,
                  p: { xs: 2, sm: 2.5 },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      mb: 0.6,
                      color: colors.primary.main,
                      flex: 1,
                      pr: 1,
                      fontSize: { xs: "1rem", sm: "1.15rem" },
                    }}
                    title={ex.name}
                  >
                    {ex.name}
                  </Typography>
                  <IconButton
                    aria-label="delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteClick(ex.id);
                    }}
                    sx={{ color: "error.main", ml: 1 }}
                  >
                    <IconTrash size={20} />
                  </IconButton>
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 0.5,
                    color: colors.text.secondary,
                    fontSize: "0.9rem",
                  }}
                >
                  {getBodyPartLabel(ex.bodyPart)} |{" "}
                  {getExerciseTypeLabel(ex.type)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <DeleteConfirmDialog
        open={confirmOpen}
        loading={deleting}
        title="Delete Exercise?"
        description="Are you sure you want to permanently delete this exercise? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setConfirmOpen(false);
          setPendingDeleteId(null);
        }}
      />
    </>
  );
}
