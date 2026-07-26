import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import type { GetUserResponse } from "@/api/types";
import colors from "@/theme/colors";

export default function UserDetails({
  user,
  onEdit,
}: {
  user: GetUserResponse;
  onEdit: () => void;
}) {
  return (
    <Box sx={{ p: 2, borderBottom: `1px solid ${colors.divider}` }}>
      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
        {user.name}
      </Typography>
      <Typography sx={{ mb: 0.5 }}>Username: {user.username}</Typography>
      <Typography sx={{ mb: 0.5 }}>Email: {user.email}</Typography>
      {user.height && (
        <Typography sx={{ mb: 0.5 }}>Height: {user.height} cm</Typography>
      )}
      {user.weight && (
        <Typography sx={{ mb: 0.5 }}>Weight: {user.weight} kg</Typography>
      )}
      <Button variant="outlined" size="small" sx={{ mt: 1 }} onClick={onEdit}>
        Update Profile
      </Button>
    </Box>
  );
}
