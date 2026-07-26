import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";
import { formatDisplayDate } from "@/utils/formatDate";

interface TimelineBarsProps {
  title: string;
  items: Array<{ date: string; value: number }>;
  accent: string;
}

export default function TimelineBars({
  title,
  items,
  accent,
}: TimelineBarsProps) {
  const maxValue = items.length
    ? Math.max(...items.map((item) => item.value))
    : 0;

  return (
    <Box
      sx={{
        borderRadius: 2,
        border: `1px solid ${colors.primary.light}44`,
        p: { xs: 1.6, sm: 2 },
        bgcolor: colors.background.paper,
        boxShadow: `0 2px 10px ${colors.primary.main}14`,
      }}
    >
      <Typography sx={{ color: colors.primary.dark, fontWeight: 700, mb: 1 }}>
        {title}
      </Typography>
      {items.length ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {items.slice(-8).map((item, index) => {
            const width =
              maxValue > 0 ? Math.max((item.value / maxValue) * 100, 6) : 6;
            return (
              <Box key={`${item.date}-${index}`}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: colors.text.secondary,
                    fontSize: "0.78rem",
                    mb: 0.3,
                  }}
                >
                  <span>{formatDisplayDate(item.date)}</span>
                  <span>{item.value}</span>
                </Box>
                <Box
                  sx={{
                    width: "100%",
                    height: 8,
                    borderRadius: 999,
                    bgcolor: `${colors.primary.light}22`,
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      height: "100%",
                      width: `${width}%`,
                      bgcolor: accent,
                      borderRadius: 999,
                    }}
                  />
                </Box>
              </Box>
            );
          })}
        </Box>
      ) : (
        <Typography sx={{ color: colors.text.secondary, fontSize: "0.86rem" }}>
          No timeline data in selected range.
        </Typography>
      )}
    </Box>
  );
}
