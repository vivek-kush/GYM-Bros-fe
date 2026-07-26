import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import type { ProfileField } from "./types";

interface ProfileDetailsGridProps {
  fields: ProfileField[];
}

export default function ProfileDetailsGrid({
  fields,
}: ProfileDetailsGridProps) {
  return (
    <Box
      sx={{
        gridColumn: { xs: "1", sm: "1 / -1" },
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
          lg: "1fr 1fr 1fr",
        },
        gap: 1.5,
      }}
    >
      {fields.map((field) => (
        <Box
          key={field.label}
          sx={{
            borderRadius: 2,
            border: `1px solid ${colors.primary.light}44`,
            bgcolor: `${colors.primary.light}12`,
            p: 1.5,
          }}
        >
          <Typography
            sx={{
              color: colors.text.secondary,
              fontSize: "0.8rem",
              mb: 0.4,
            }}
          >
            {field.label}
          </Typography>
          <Typography fontWeight={700} sx={{ color: colors.text.primary }}>
            {field.value}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
