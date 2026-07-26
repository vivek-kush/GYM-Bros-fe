import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import { Workout } from "@/api/types";
import { useRouter } from "next/navigation";
import { formatDateWithDay } from "@/utils/formatDate";
import IconButton from "@mui/material/IconButton";
import { IconTrash } from "@tabler/icons-react";
import { deleteWorkout, updateWorkout } from "@/api/workout";
import { useState } from "react";
import WorkoutModal from "@/app/allWorkouts/WorkoutModal";
import { IconPencil } from "@tabler/icons-react";
import DeleteConfirmDialog from "@/app/common/components/DeleteConfirmDialog";

interface WorkoutTableProps {
  workouts: Workout[];
  onRowClick?: (workout: Workout) => void;
  onDeleteSuccess?: (id: string) => void;
  onSuccessUpdate?: (workout: Workout) => void;
}

export default function WorkoutTable({
  workouts,
  onRowClick,
  onDeleteSuccess,
  onSuccessUpdate,
}: WorkoutTableProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  // Open edit modal with selected workout
  const handleEditClick = (workout: Workout) => {
    setEditingWorkout(workout);
    setEditModalOpen(true);
  };

  // Handle update workout
  const handleUpdateWorkout = async (data: { name: string }) => {
    if (!editingWorkout) return;
    setEditModalOpen(false);
    try {
      const updatedWorkout = await updateWorkout(editingWorkout.id, data);
      // Update the workouts list in place
      onSuccessUpdate?.(updatedWorkout);
    } catch (e) {}
    setEditingWorkout(null);
  };

  const handleDeleteClick = (id: string) => {
    setPendingDeleteId(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    setDeletingId(pendingDeleteId);
    setConfirmOpen(false);
    try {
      await deleteWorkout(pendingDeleteId);
      onDeleteSuccess?.(pendingDeleteId);
    } finally {
      setDeletingId(null);
      setPendingDeleteId(null);
    }
  };
  return (
    <>
      <Box
        component="table"
        sx={{
          width: "100%",
          borderCollapse: "separate",
          borderSpacing: 0,
          borderRadius: 2.5,
          overflow: "hidden",
          mt: 0.6,
        }}
      >
        <Box component="thead">
          <Box component="tr" sx={{ background: `${colors.primary.light}22` }}>
            <Box
              component="th"
              sx={{
                textAlign: "left",
                p: { xs: 1, sm: 1.2 },
                fontWeight: 600,
                color: colors.primary.dark,
              }}
            >
              <Typography
                variant="subtitle1"
                fontWeight={600}
                fontSize={{ xs: 14, sm: 18 }}
                color={colors.primary.dark}
              >
                Workout Name
              </Typography>
            </Box>
            <Box
              component="th"
              sx={{
                textAlign: "left",
                p: { xs: 1, sm: 1.2 },
                fontWeight: 600,
                color: colors.primary.dark,
              }}
            >
              <Typography
                variant="subtitle1"
                fontWeight={600}
                fontSize={{ xs: 14, sm: 18 }}
                color={colors.primary.dark}
              >
                Date
              </Typography>
            </Box>
            <Box
              component="th"
              sx={{
                textAlign: "right",
                p: { xs: 1, sm: 1.2 },
                fontWeight: 600,
                color: colors.primary.dark,
                width: 56,
              }}
            >
              <Typography
                variant="subtitle1"
                fontWeight={600}
                color={colors.primary.dark}
              >
                {""}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box component="tbody">
          {workouts.map((workout) => (
            <Box
              component="tr"
              key={workout.id}
              sx={{
                cursor: "pointer",
                transition: "background 0.2s",
                background: colors.background.paper,
                "&:nth-of-type(even)": {
                  background: `${colors.primary.light}11`,
                },
                "&:hover": { background: `${colors.primary.light}22` },
              }}
            >
              <Box
                component="td"
                sx={{
                  p: { xs: 1.1, sm: 1.5 },
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() =>
                  onRowClick
                    ? onRowClick(workout)
                    : router.push(`/workouts?workoutId=${workout.id}`)
                }
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: 14, sm: 17 },
                    color: colors.text.primary,
                  }}
                >
                  {workout.name}
                </Typography>
              </Box>
              <Box
                component="td"
                sx={{
                  p: { xs: 1.1, sm: 1.5 },
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() =>
                  onRowClick
                    ? onRowClick(workout)
                    : router.push(`/workouts?workoutId=${workout.id}`)
                }
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: 13, sm: 16 },
                    color: colors.text.secondary,
                  }}
                >
                  {formatDateWithDay(workout.date)}
                </Typography>
              </Box>
              <Box
                component="td"
                sx={{
                  p: { xs: 0.8, sm: 1.2 },
                  border: "none",
                  width: 56,
                  textAlign: "right",
                  display: "flex",
                  gap: 1,
                  justifyContent: "flex-end",
                }}
              >
                <IconButton
                  aria-label="edit"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEditClick(workout);
                  }}
                  sx={{ color: colors.error.main }}
                >
                  <IconPencil size={20} />
                </IconButton>
                <IconButton
                  aria-label="delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteClick(workout.id);
                  }}
                  disabled={deletingId === workout.id}
                  sx={{ color: colors.error.main }}
                >
                  <IconTrash size={22} />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      <WorkoutModal
        open={editModalOpen}
        mode="update"
        initialWorkout={editingWorkout ?? undefined}
        onClose={() => {
          setEditModalOpen(false);
          setEditingWorkout(null);
        }}
        onSubmit={handleUpdateWorkout}
      />

      <DeleteConfirmDialog
        open={confirmOpen}
        loading={!!deletingId}
        title="Delete Workout?"
        description="Are you sure you want to permanently delete this workout? This action cannot be undone."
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
