import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import { IconX } from "@tabler/icons-react";
import EditableSetList from "./EditableSetList";
import { SetEntity, Exercise } from "@/api/types";
import colors from "@/theme/colors";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

interface SetListDialogProps {
  open: boolean;
  onClose: () => void;
  exercise: Exercise;
  sets: SetEntity[];
  onEdit: (setId: string, data: Partial<SetEntity>) => void;
  onDelete: (setId: string) => void;
  onAdd: (setData: Partial<SetEntity>) => void;
}

export default function SetListDialog({
  open,
  onClose,
  exercise,
  sets,
  onEdit,
  onDelete,
  onAdd,
}: SetListDialogProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={isMobile}
      maxWidth="md"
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
          width: "100%",
          m: 0,
          transition: "box-shadow 0.3s, border 0.3s",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: 700,
          fontSize: { xs: 18, sm: 24 },
          color: colors.primary.dark,
          letterSpacing: 1,
          mb: 0.5,
          pr: 1,
        }}
      >
        {exercise.name} Sets
        <IconButton
          onClick={onClose}
          size="small"
          aria-label="close"
          sx={{
            color: colors.error.main,
            background: `${colors.error.light}22`,
            borderRadius: 2,
            transition: "background 0.2s",
            "&:hover": {
              background: `${colors.error.light}66`,
              color: colors.error.dark,
            },
          }}
        >
          <IconX size={20} />
        </IconButton>
      </DialogTitle>
      <DialogContent
        dividers
        sx={{
          maxHeight: { xs: "none", sm: 520 },
          minWidth: 0,
          px: { xs: 1, sm: 2 },
          pb: { xs: 2, sm: 3 },
        }}
      >
        <EditableSetList
          sets={sets}
          exerciseType={exercise.type}
          onEdit={onEdit}
          onDelete={onDelete}
          onAdd={onAdd}
        />
      </DialogContent>
    </Dialog>
  );
}
