import { SetEntity, ExerciseType } from "@/api/types";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import {
  IconDumbbell,
  IconClock,
  Icon123,
  IconEdit,
  IconTrash,
  IconPlus,
} from "@tabler/icons-react";
import { formatDuration } from "./setHelpers";
import Button from "@mui/material/Button";
import EditSetDialog from "./EditSetDialog";
import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

interface EditableSetListProps {
  sets: SetEntity[];
  exerciseType: ExerciseType;
  onEdit: (setId: string, data: Partial<SetEntity>) => void;
  onDelete: (setId: string) => void;
  onAdd: (setData: Partial<SetEntity>) => void;
}

export default function EditableSetList({
  sets,
  exerciseType,
  onEdit,
  onDelete,
  onAdd,
}: EditableSetListProps) {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingSet, setEditingSet] = useState<SetEntity | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Open dialog for editing
  const handleEdit = (set: SetEntity) => {
    setEditingSet(set);
    setIsCreating(false);
    setEditDialogOpen(true);
  };
  // Open dialog for creating
  const handleAdd = () => {
    setEditingSet(null);
    setIsCreating(true);
    setEditDialogOpen(true);
  };
  // Save handler
  const handleSave = (data: Partial<SetEntity>) => {
    setEditDialogOpen(false);
    if (isCreating) {
      onAdd(data);
    } else if (editingSet) {
      onEdit(editingSet.id, data);
    }
  };
  // Close dialog
  const handleClose = () => {
    setEditDialogOpen(false);
  };
  return (
    <Box
      sx={{
        background: `transparent`,
        display: "flex",
        flexDirection: "column",
        gap: 1,
        pl: 1,
        mb: 0,
      }}
    >
      {/* Add Set button moved to bottom below */}
      {sets.length === 0 && (
        <Typography variant="body2" color={colors.text.secondary}>
          No sets recorded.
        </Typography>
      )}
      {sets.map((set, idx) => {
        let icon = null;
        let main = null;
        let details = null;
        if (exerciseType === ExerciseType.WEIGHTS) {
          icon = (
            <IconDumbbell
              size={22}
              color={colors.primary.main}
              style={{ marginRight: 8 }}
            />
          );
          main = (
            <>
              <strong>Weight:</strong> {set.weight} kg
            </>
          );
          details = (
            <span style={{ marginLeft: 16 }}>
              <strong>Reps:</strong> {set.reps}
            </span>
          );
        } else if (exerciseType === ExerciseType.TIMING) {
          icon = (
            <IconClock
              size={22}
              color={colors.info.main}
              style={{ marginRight: 8 }}
            />
          );
          main = (
            <>
              <strong>Duration:</strong> {formatDuration(set.duration)}
            </>
          );
        } else if (exerciseType === ExerciseType.COUNTS) {
          icon = (
            <Icon123
              size={22}
              color={colors.info.main}
              style={{ marginRight: 8 }}
            />
          );
          main = (
            <>
              <strong>Count:</strong> {set.count}
            </>
          );
        } else {
          main = <>Unknown set type</>;
        }
        return (
          <Box
            key={set.id}
            sx={{
              display: "flex",
              alignItems: { xs: "flex-start", sm: "center" },
              flexWrap: "wrap",
              bgcolor: colors.background.default,
              borderRadius: 2,
              boxShadow: `0 1px 4px ${colors.primary.light}11`,
              p: { xs: 1, sm: 1.2 },
              mb: 0.5,
              minHeight: 38,
              position: "relative",
              rowGap: 0.75,
            }}
          >
            <Typography
              sx={{
                fontWeight: 600,
                color: colors.accent.main,
                minWidth: 28,
                mr: 1,
              }}
            >
              {idx + 1}.
            </Typography>
            {icon}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: { xs: 0.75, sm: 0 },
                minWidth: 0,
              }}
            >
              <span style={{ fontSize: 15 }}>{main}</span>
              {details}
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                marginLeft: "auto",
                mt: { xs: 0.25, sm: 0 },
              }}
            >
              <Tooltip title="Edit Set">
                <IconButton
                  onClick={() => handleEdit(set)}
                  size="small"
                  sx={{ ml: 1, color: colors.info.main }}
                  aria-label="Edit set"
                >
                  <IconEdit size={18} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete Set">
                <IconButton
                  onClick={() => onDelete(set.id)}
                  size="small"
                  sx={{ color: colors.error.main }}
                  aria-label="Delete set"
                >
                  <IconTrash size={18} />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        );
      })}
      {/* Add Set button at the very bottom, full width, primary color */}
      <Box sx={{ mt: 3 }}>
        <Button
          onClick={handleAdd}
          fullWidth
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1.2,
            background: colors.primary.main,
            borderRadius: 2,
            color: colors.primary.contrastText,
            fontWeight: 600,
            fontSize: 16,
            py: 1.5,
            boxShadow: `0 2px 8px ${colors.primary.main}11`,
            outline: "none",
            transition: "box-shadow 0.2s, border 0.2s, background 0.2s",
            "&:hover": {
              background: colors.primary.dark,
              color: colors.primary.contrastText,
              boxShadow: `0 4px 16px ${colors.primary.main}22`,
            },
          }}
        >
          <IconPlus size={20} color={colors.primary.contrastText} />
          Add Set
        </Button>
      </Box>
      <EditSetDialog
        open={editDialogOpen}
        set={editingSet}
        exerciseType={exerciseType}
        onSave={handleSave}
        onClose={handleClose}
      />
    </Box>
  );
}
