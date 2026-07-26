import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";

interface StatBoxProps {
  label: string;
  value: string | number;
  textColor?: string;
}

export default function StatBox({ label, value, textColor }: StatBoxProps) {
  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 160,
        bgcolor: colors.background.paper,
        borderRadius: 3,
        p: 3,
        boxShadow: `0 1px 4px ${colors.primary.light}11`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography
        variant="h6"
        sx={{ color: textColor || colors.primary.main, fontWeight: 600 }}
      >
        {label}
      </Typography>
      <Typography
        variant="h4"
        sx={{ color: textColor || colors.primary.dark, fontWeight: 700, mt: 1 }}
      >
        {value}
      </Typography>
    </Box>
  );
}
