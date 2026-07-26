"use client";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { IconPlus } from "@tabler/icons-react";
import ExerciseFilters from "./components/ExerciseFilters";
import ExerciseList from "./components/ExerciseList";
import AddExerciseDialog from "./components/AddExerciseDialog";
import { fetchExercises, createExercise, updateExercise } from "@/api/exercise";
import type { Exercise, ExerciseBodyPart, ExerciseType } from "@/api/types";
import colors from "@/theme/colors";

export default function ExercisesView() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ name: "", bodyPart: "", type: "" });
  const [addOpen, setAddOpen] = useState(false);
  const [editExercise, setEditExercise] = useState<Exercise | null>(null);
  const [error, setError] = useState("");

  const loadExercises = async () => {
    setLoading(true);
    try {
      const data = await fetchExercises();
      setExercises(data);
      setError("");
    } catch {
      setError("Failed to load exercises");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetch = async () => {
      await loadExercises();
    };
    fetch();
  }, []);

  const handleAdd = async (data: {
    name: string;
    bodyPart: ExerciseBodyPart;
    type: ExerciseType;
  }) => {
    try {
      await createExercise({
        name: data.name,
        bodyPart: data.bodyPart as ExerciseBodyPart,
        type: data.type as ExerciseType,
      });
      setAddOpen(false);
      loadExercises();
    } catch {
      setError("Failed to add exercise");
    }
  };

  const handleEdit = async (data: {
    name: string;
    bodyPart: ExerciseBodyPart;
    type: ExerciseType;
  }) => {
    if (!editExercise) return;
    try {
      await updateExercise(editExercise.id, {
        name: data.name,
        bodyPart: data.bodyPart as ExerciseBodyPart,
        type: data.type as ExerciseType,
      });
      setEditExercise(null);
      loadExercises();
    } catch {
      setError("Failed to update exercise");
    }
  };

  const filtered = exercises.filter(
    (ex) =>
      (!filter.name ||
        ex.name.toLowerCase().includes(filter.name.toLowerCase())) &&
      (!filter.bodyPart || ex.bodyPart === filter.bodyPart) &&
      (!filter.type || ex.type === filter.type),
  );
  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        mx: "auto",
        minHeight: { xs: "auto", sm: 600 },
        borderRadius: { xs: 2.5, sm: 4 },
        background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.accent.light}33 100%)`,
        boxShadow: `0 8px 32px ${colors.primary.main}22`,
        p: { xs: 1.5, sm: 4 },
        position: "relative",
        overflow: "hidden",
        mt: { xs: 2, sm: 4 },
        display: "flex",
        flexDirection: "column",
        gap: { xs: 2, sm: 3 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1.2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: { xs: "wrap", sm: "nowrap" },
            mb: 2,
            pt: 2,
            background: "transparent",
            px: 0,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: colors.primary.dark,
              letterSpacing: { xs: 0.4, sm: 1 },
              textShadow: `0 2px 8px ${colors.primary.light}22`,
              fontSize: { xs: "1.4rem", sm: "2.125rem" },
            }}
          >
            Exercises
          </Typography>
          <Button
            variant="contained"
            startIcon={<IconPlus size={20} />}
            onClick={() => setAddOpen(true)}
            sx={{
              background: colors.accent.main,
              color: colors.accent.contrastText,
              boxShadow: `0 2px 8px ${colors.accent.main}33`,
              fontWeight: 600,
              fontSize: { xs: "0.8rem", sm: "0.92rem" },
              px: { xs: 1.5, sm: 2.5 },
              py: { xs: 0.85, sm: 1.1 },
              "&:hover": {
                background: colors.accent.dark,
              },
            }}
          >
            <Box
              component="span"
              sx={{ display: { xs: "inline", sm: "none" } }}
            >
              Add
            </Box>
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" } }}
            >
              Add Exercise
            </Box>
          </Button>
        </Box>
        <ExerciseFilters filter={filter} onChange={setFilter} />
      </Box>
      {error && <Typography color="error">{error}</Typography>}
      <Box
        sx={{
          width: "100%",
          p: { xs: 1.2, sm: 2 },
          borderRadius: 3,
          background: colors.background.paper,
          border: `1px solid ${colors.primary.light}44`,
          boxShadow: `0 4px 18px ${colors.primary.main}18`,
        }}
      >
        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          <ExerciseList
            exercises={filtered}
            onEdit={(exercise) => setEditExercise(exercise)}
          />
        )}
      </Box>
      <AddExerciseDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={handleAdd}
        mode="add"
      />
      <AddExerciseDialog
        open={!!editExercise}
        onClose={() => setEditExercise(null)}
        onAdd={handleEdit}
        initialData={
          editExercise
            ? {
                name: editExercise.name,
                bodyPart: editExercise.bodyPart,
                type: editExercise.type,
              }
            : undefined
        }
        mode="edit"
      />
      {/* Decorative accent circle */}
      <Box
        sx={{
          position: "absolute",
          right: -120,
          bottom: -120,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.accent.light}55 0%, transparent 70%)`,
          zIndex: 0,
        }}
      />
    </Box>
  );
}
