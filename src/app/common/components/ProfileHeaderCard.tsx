import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";

interface ProfileHeaderCardProps {
  name?: string;
  username?: string;
  email?: string;
  avatarSrc?: string;
}

export default function ProfileHeaderCard({
  name,
  username,
  email,
  avatarSrc = "/pp.jpg",
}: ProfileHeaderCardProps) {
  const profileInitials = (name || username || "GB")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: colors.background.paper,
        borderRadius: 3,
        p: { xs: 2, sm: 3 },
        boxShadow: `0 4px 18px ${colors.primary.main}18`,
        border: `1px solid ${colors.primary.light}44`,
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: "center",
        gap: 2,
      }}
    >
      <Avatar
        src={avatarSrc}
        sx={{
          width: { xs: 84, sm: 96 },
          height: { xs: 84, sm: 96 },
          fontSize: { xs: "1.6rem", sm: "1.9rem" },
          fontWeight: 700,
          bgcolor: colors.primary.main,
          color: colors.primary.contrastText,
        }}
      >
        {profileInitials}
      </Avatar>

      <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
        <Typography
          variant="h6"
          sx={{ color: colors.text.primary, fontWeight: 700 }}
        >
          {name || "Gym Bro"}
        </Typography>
        <Typography
          sx={{ color: colors.primary.main, fontWeight: 600, mb: 0.4 }}
        >
          {username ? `@${username}` : "@gymbro"}
        </Typography>
        <Typography sx={{ color: colors.text.secondary }}>
          {email || "No email added"}
        </Typography>
      </Box>
    </Box>
  );
}
