import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import { IconTrash } from "@tabler/icons-react";
import colors from "@/theme/colors";
import React from "react";
import Icon from "@mui/material/Icon";

interface DeleteConfirmDialogProps {
  open: boolean;
  loading?: boolean;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  open,
  loading = false,
  title = "Delete Item?",
  description = "Are you sure you want to permanently delete this item? This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}) => (
  <Dialog
    open={open}
    onClose={onCancel}
    PaperProps={{ sx: { borderRadius: 4 } }}
  >
    <DialogTitle
      sx={{
        fontWeight: 700,
        color: colors.error.main,
        pb: 0,
        textAlign: "center",
        pt: 3,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Icon
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: colors.blue[50],
            borderRadius: "50%",
            width: 68,
            height: 68,
            boxShadow: `0 2px 8px ${colors.primary.light}33`,
          }}
        >
          <IconTrash size={38} color={colors.error.main} />
        </Icon>
      </div>
      {title}
    </DialogTitle>
    <DialogContent sx={{ pt: 1, pb: 2, minWidth: 320, textAlign: "center" }}>
      <span
        style={{
          color: colors.text.primary,
          fontSize: 17,
          display: "block",
          marginBottom: 8,
        }}
      >
        {description}
      </span>
    </DialogContent>
    <DialogActions
      sx={{ justifyContent: "space-between", px: 3, pb: 3, pt: 1 }}
    >
      <Button
        onClick={onCancel}
        disabled={loading}
        variant="outlined"
        color="primary"
        sx={{ minWidth: 110, fontWeight: 600, borderRadius: 2 }}
      >
        {cancelText}
      </Button>
      <Button
        onClick={onConfirm}
        color="error"
        variant="contained"
        disabled={loading}
        sx={{ minWidth: 110, fontWeight: 600, borderRadius: 2, ml: 2 }}
        startIcon={<IconTrash size={20} />}
      >
        {confirmText}
      </Button>
    </DialogActions>
  </Dialog>
);

export default DeleteConfirmDialog;
