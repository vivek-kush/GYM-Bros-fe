import { CreateSetRequest, Exercise, SetEntity } from "@/api/types";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import { getExerciseTypeLabel } from "@/app/exercises/components/exerciseLabelHelpers";
import SetListDialog from "./SetListDialog";
import { useState } from "react";
import { IconChartBar, IconTrash } from "@tabler/icons-react";
import DeleteConfirmDialog from "@/app/common/components/DeleteConfirmDialog";
import * as setApi from "@/api/set";
import SetList from "./SetList";
import IconButton from "@mui/material/IconButton";
import Grid from "@mui/material/Grid";
import { useRouter } from "next/navigation";

interface WorkoutExerciseProps {
  exercise: Exercise;
  sets: SetEntity[];
  workoutExerciseId: string;
  onDeleted: (id: string) => void;
}

export default function WorkoutExercise({
  exercise,
  sets,
  workoutExerciseId,
  onDeleted,
}: WorkoutExerciseProps) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [setList, setSetList] = useState<SetEntity[]>(sets);
  const [loading, setLoading] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  // Open modal with set details
  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  // Edit set
  const handleEditSet = async (setId: string, data: Partial<SetEntity>) => {
    setLoading(true);
    try {
      const updated = await setApi.updateSet(setId, data as CreateSetRequest);
      setSetList((prev) =>
        prev.map((s) => (s.id === updated.id ? updated : s)),
      );
    } finally {
      setLoading(false);
    }
  };

  // Add set
  const handleAddSet = async (setData: Partial<SetEntity>) => {
    setLoading(true);
    try {
      const newSet = await setApi.createSet({
        workoutExerciseId: workoutExerciseId || "",
        ...setData,
      });
      setSetList((prev) => [...prev, newSet]);
    } finally {
      setLoading(false);
    }
  };

  // Delete set
  // Ask for confirmation before deleting
  const handleDeleteSet = (setId: string) => {
    setPendingDeleteId(setId);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    setLoading(true);
    try {
      await setApi.deleteSet(pendingDeleteId);
      setSetList((prev) => prev.filter((s) => s.id !== pendingDeleteId));
    } finally {
      setLoading(false);
      setDeleteConfirmOpen(false);
      setPendingDeleteId(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirmOpen(false);
    setPendingDeleteId(null);
  };

  return (
    <Grid item xs={12} sm={6} sx={{ height: "100%" }}>
      <Box
        sx={{
          mb: { xs: 1.5, sm: 2.2 },
          p: { xs: 1.8, sm: 2.4 },
          borderRadius: 3,
          bgcolor: colors.background.paper,
          border: `1px solid ${colors.primary.light}44`,
          boxShadow: `0 4px 18px ${colors.primary.main}18`,
          cursor: "pointer",
          transition: "box-shadow 0.2s, border-color 0.2s",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          "&:hover": {
            boxShadow: `0 8px 20px ${colors.primary.main}22`,
            borderColor: `${colors.primary.main}77`,
          },
        }}
        onClick={handleOpenModal}
      >
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Typography
            variant="h6"
            sx={{
              color: colors.primary.dark,
              fontWeight: 600,
              mr: 1,
              fontSize: { xs: "1rem", sm: "1.2rem" },
            }}
          >
            {exercise.name}{" "}
            <span style={{ color: colors.text.secondary, fontWeight: 400 }}>
              ({getExerciseTypeLabel(exercise.type)})
            </span>
            <span
              style={{
                color: colors.accent.main,
                fontWeight: 500,
                marginLeft: 8,
              }}
            >
              {setList.length} {setList.length === 1 ? "set" : "sets"}
            </span>
          </Typography>
          <Box sx={{ flex: 1 }} />
          <IconButton
            aria-label="track exercise analytics"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/analysis?exerciseId=${exercise.id}`);
            }}
            sx={{
              ml: 1,
              color: colors.info.main,
              background: `${colors.info.light}22`,
              borderRadius: 2,
              "&:hover": {
                background: `${colors.info.light}66`,
                color: colors.info.dark,
              },
            }}
          >
            <IconChartBar size={20} />
          </IconButton>
          <IconButton
            aria-label="delete workout exercise"
            onClick={(e) => {
              e.stopPropagation();
              onDeleted(workoutExerciseId);
            }}
            sx={{
              ml: 1,
              color: colors.error.main,
              background: `${colors.error.light}22`,
              borderRadius: 2,
              "&:hover": {
                background: `${colors.error.light}66`,
                color: colors.error.dark,
              },
            }}
          >
            <IconTrash size={20} />
          </IconButton>
        </Box>
        <Box component="ul" sx={{ pl: 3, mb: 0 }}>
          <SetList sets={setList} exerciseType={exercise.type} />
        </Box>
      </Box>
      {/* Modal for editing sets */}
      <SetListDialog
        open={modalOpen}
        onClose={handleCloseModal}
        exercise={exercise}
        sets={setList}
        onEdit={handleEditSet}
        onDelete={handleDeleteSet}
        onAdd={handleAddSet}
      />
      <DeleteConfirmDialog
        open={deleteConfirmOpen}
        loading={loading}
        title="Delete Set?"
        description="Are you sure you want to permanently delete this set? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </Grid>
  );
}
