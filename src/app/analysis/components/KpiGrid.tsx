import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import type { KpiItem } from "./types";

interface KpiGridProps {
  kpis: KpiItem[];
}

export default function KpiGrid({ kpis }: KpiGridProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
        gap: 1,
      }}
    >
      {kpis.map((kpi) => (
        <Box
          key={kpi.label}
          sx={{
            bgcolor: colors.background.paper,
            borderRadius: 2,
            p: { xs: 1.5, sm: 2 },
            boxShadow: `0 2px 10px ${colors.primary.main}14`,
            border: `1px solid ${colors.primary.light}44`,
          }}
        >
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            {kpi.label}
          </Typography>
          <Typography
            sx={{ color: colors.primary.dark, fontWeight: 700, mt: 0.4 }}
          >
            {kpi.value}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
