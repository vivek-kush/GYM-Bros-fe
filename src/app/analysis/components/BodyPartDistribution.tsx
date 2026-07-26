import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import colors from "@/theme/colors";
import type { BodyPartAnalysisItem } from "@/api/types";

interface BodyPartDistributionProps {
  bodyParts: BodyPartAnalysisItem[];
}

export default function BodyPartDistribution({
  bodyParts,
}: BodyPartDistributionProps) {
  const [hoveredBodyPart, setHoveredBodyPart] = useState<string | null>(null);

  const { chartItems, pieSegments, pieBackground } = useMemo(() => {
    const items = bodyParts
      .filter((part) => part.percentageOfTotalSets > 0)
      .map((part, idx) => ({
        ...part,
        color: colors.glossy.chart[idx % colors.glossy.chart.length],
      }));

    const total = items.reduce(
      (sum, item) => sum + item.percentageOfTotalSets,
      0,
    );

    const pieData = items.reduce(
      (acc, item) => {
        const normalized =
          total > 0 ? (item.percentageOfTotalSets / total) * 100 : 0;
        const start = acc.cursor;
        const end = acc.cursor + normalized;
        acc.stops.push(`${item.color} ${start}% ${end}%`);
        acc.segments.push({
          bodyPart: item.bodyPart,
          percentage: item.percentageOfTotalSets,
          start,
          end,
        });
        return { stops: acc.stops, segments: acc.segments, cursor: end };
      },
      {
        stops: [] as string[],
        segments: [] as Array<{
          bodyPart: string;
          percentage: number;
          start: number;
          end: number;
        }>,
        cursor: 0,
      },
    );

    const background = pieData.stops.length
      ? `conic-gradient(${pieData.stops.join(", ")})`
      : `conic-gradient(${colors.grey[300]} 0% 100%)`;

    return {
      chartItems: items,
      pieSegments: pieData.segments,
      pieBackground: background,
    };
  }, [bodyParts]);

  const hoveredPart = pieSegments.find(
    (segment) => segment.bodyPart === hoveredBodyPart,
  );
  const hoverLabel = hoveredPart
    ? `${hoveredPart.bodyPart.replaceAll("_", " ")} - ${hoveredPart.percentage.toFixed(1)}%`
    : "";

  return (
    <Box
      sx={{
        bgcolor: colors.background.paper,
        borderRadius: 3,
        p: { xs: 2, sm: 3 },
        boxShadow: `0 4px 18px ${colors.primary.main}18`,
        border: `1px solid ${colors.primary.light}44`,
      }}
    >
      <Typography
        variant="h6"
        sx={{ color: colors.primary.dark, fontWeight: 700, mb: 1.2 }}
      >
        Body Part Distribution
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "280px 1fr" },
          gap: 2,
          alignItems: "center",
        }}
      >
        {chartItems.length ? (
          <>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Tooltip
                title={hoverLabel}
                arrow
                disableHoverListener={!hoveredPart}
                slotProps={{
                  tooltip: {
                    sx: {
                      bgcolor: colors.glossy.tooltipBg,
                      color: colors.glossy.tooltipText,
                      fontSize: "0.78rem",
                      fontWeight: 600,
                    },
                  },
                  arrow: {
                    sx: {
                      color: colors.glossy.tooltipBg,
                    },
                  },
                }}
              >
                <Box
                  onMouseLeave={() => setHoveredBodyPart(null)}
                  onMouseMove={(event) => {
                    const rect = event.currentTarget.getBoundingClientRect();
                    const x = event.clientX - rect.left;
                    const y = event.clientY - rect.top;
                    const cx = rect.width / 2;
                    const cy = rect.height / 2;
                    const dx = x - cx;
                    const dy = y - cy;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const outerRadius = rect.width / 2;
                    const innerRadius = outerRadius * 0.55;

                    if (distance < innerRadius || distance > outerRadius) {
                      setHoveredBodyPart(null);
                      return;
                    }

                    const angle =
                      ((Math.atan2(dy, dx) * 180) / Math.PI + 90 + 360) % 360;
                    const percentage = (angle / 360) * 100;
                    const segment = pieSegments.find(
                      (item) =>
                        percentage >= item.start &&
                        (percentage < item.end || item.end === 100),
                    );
                    setHoveredBodyPart(segment?.bodyPart ?? null);
                  }}
                  sx={{
                    width: { xs: 240, sm: 260 },
                    height: { xs: 240, sm: 260 },
                    borderRadius: "50%",
                    background: pieBackground,
                    boxShadow: `0 12px 26px ${colors.primary.main}30, ${colors.glossy.pieInsetGlow}`,
                    position: "relative",
                    border: `1px solid ${colors.background.paper}`,
                    transition: `transform ${colors.glossy.motion}, box-shadow ${colors.glossy.motion}`,
                    "&:hover": {
                      transform: "scale(1.02)",
                      boxShadow: `0 14px 30px ${colors.primary.main}38, ${colors.glossy.pieInsetGlow}`,
                    },
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      background: colors.glossy.pieReflect,
                      pointerEvents: "none",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      inset: { xs: 54, sm: 58 },
                      borderRadius: "50%",
                      bgcolor: colors.background.paper,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      px: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        color: colors.primary.dark,
                        textTransform: "capitalize",
                      }}
                    >
                      {hoveredPart
                        ? `${hoveredPart.bodyPart.replaceAll("_", " ")}\n${hoveredPart.percentage.toFixed(1)}%`
                        : "Body Part\nSplit"}
                    </Typography>
                  </Box>
                </Box>
              </Tooltip>
            </Box>

            <Box sx={{ display: "grid", gap: 0.8 }}>
              {chartItems.map((part) => (
                <Box
                  key={part.bodyPart}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "16px 1fr auto",
                    alignItems: "center",
                    gap: 1,
                    py: 0.2,
                  }}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      bgcolor: part.color,
                    }}
                  />
                  <Typography
                    sx={{
                      color: colors.text.secondary,
                      fontSize: { xs: "0.82rem", sm: "0.88rem" },
                      textTransform: "capitalize",
                    }}
                  >
                    {part.bodyPart.replaceAll("_", " ")}
                  </Typography>
                  <Typography
                    sx={{
                      color: colors.text.primary,
                      fontWeight: 700,
                      fontSize: { xs: "0.82rem", sm: "0.88rem" },
                    }}
                  >
                    {part.percentageOfTotalSets.toFixed(1)}%
                  </Typography>
                </Box>
              ))}
            </Box>
          </>
        ) : (
          <Typography sx={{ color: colors.text.secondary }}>
            No body-part data available.
          </Typography>
        )}
      </Box>
    </Box>
  );
}
