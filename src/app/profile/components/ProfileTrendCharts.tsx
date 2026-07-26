import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { UserBmiHistoryItem } from "@/api/types";
import colors from "@/theme/colors";
import { useMemo, useState } from "react";

interface ProfileTrendChartsProps {
  history: UserBmiHistoryItem[];
}

interface SimpleLineChartProps {
  title: string;
  unit: string;
  color: string;
  data: Array<{ label: string; value: number }>;
  enableHoverDetails?: boolean;
}

const CHART_PADDING = { top: 12, right: 14, bottom: 30, left: 48 };

function buildChartPoints(
  values: number[],
  width: number,
  height: number,
  padding: { top: number; right: number; bottom: number; left: number },
) {
  if (!values.length) return [] as Array<{ x: number; y: number }>;

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = maxVal - minVal || 1;
  const innerWidth = Math.max(1, width - padding.left - padding.right);
  const innerHeight = Math.max(1, height - padding.top - padding.bottom);

  return values.map((value, index) => {
    const x =
      values.length <= 1
        ? padding.left + innerWidth / 2
        : padding.left + (index / (values.length - 1)) * innerWidth;
    const normalized = (value - minVal) / span;
    const y = height - padding.bottom - normalized * innerHeight;
    return { x, y };
  });
}

function buildPolylinePoints(points: Array<{ x: number; y: number }>) {
  if (points.length < 2) return "";

  return points
    .map((point) => {
      return `${point.x},${point.y}`;
    })
    .join(" ");
}

function SimpleLineChart({
  title,
  unit,
  color,
  data,
  enableHoverDetails = false,
}: SimpleLineChartProps) {
  const width = 600;
  const height = 240;
  const values = data.map((item) => item.value);
  const chartPoints = useMemo(
    () => buildChartPoints(values, width, height, CHART_PADDING),
    [values],
  );
  const points = buildPolylinePoints(chartPoints);
  const latestValue = values.at(-1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const minValue = useMemo(() => Math.min(...values), [values]);
  const maxValue = useMemo(() => Math.max(...values), [values]);
  const valueSpan = maxValue - minValue || 1;

  const yTicks = useMemo(() => {
    const tickCount = 5;
    return Array.from({ length: tickCount }, (_, i) => {
      const ratio = i / (tickCount - 1);
      const value = maxValue - ratio * valueSpan;
      const y =
        CHART_PADDING.top +
        ratio * (height - CHART_PADDING.top - CHART_PADDING.bottom);
      return { y, label: value.toFixed(1) };
    });
  }, [height, maxValue, valueSpan]);

  const xTickIndices = useMemo(() => {
    if (data.length <= 1) return [0];
    const desiredTicks = Math.min(4, data.length);
    const indices = new Set<number>();
    for (let i = 0; i < desiredTicks; i += 1) {
      indices.add(Math.round((i / (desiredTicks - 1)) * (data.length - 1)));
    }
    return Array.from(indices).sort((a, b) => a - b);
  }, [data.length]);

  const hoveredData =
    hoveredIndex !== null && hoveredIndex >= 0 && hoveredIndex < data.length
      ? data[hoveredIndex]
      : null;
  const hoveredPoint =
    hoveredIndex !== null &&
    hoveredIndex >= 0 &&
    hoveredIndex < chartPoints.length
      ? chartPoints[hoveredIndex]
      : null;

  return (
    <Box
      sx={{
        borderRadius: 2,
        border: `1px solid ${colors.primary.light}44`,
        bgcolor: colors.background.paper,
        p: 1.5,
      }}
    >
      <Typography sx={{ color: colors.text.secondary, fontSize: "0.82rem" }}>
        {title}
      </Typography>
      <Typography sx={{ color: colors.text.primary, fontWeight: 700, mb: 1 }}>
        {typeof latestValue === "number"
          ? `${latestValue.toFixed(1)} ${unit}`
          : "-"}
      </Typography>

      {data.length >= 2 ? (
        <Box sx={{ width: "100%", overflowX: "auto" }}>
          <Box sx={{ minWidth: 280, position: "relative" }}>
            <svg
              viewBox={`0 0 ${width} ${height}`}
              width="100%"
              height="190"
              preserveAspectRatio="none"
              role="img"
              aria-label={`${title} trend graph`}
              onMouseLeave={() => setHoveredIndex(null)}
              onMouseMove={(event) => {
                if (!enableHoverDetails || data.length < 2) return;
                const rect = event.currentTarget.getBoundingClientRect();
                const relativeXRaw =
                  ((event.clientX - rect.left) / rect.width) * width;
                const relativeX = Math.max(
                  CHART_PADDING.left,
                  Math.min(width - CHART_PADDING.right, relativeXRaw),
                );
                const approxIndex = Math.round(
                  ((relativeX - CHART_PADDING.left) /
                    (width - CHART_PADDING.left - CHART_PADDING.right)) *
                    (data.length - 1),
                );
                const clampedIndex = Math.max(
                  0,
                  Math.min(data.length - 1, approxIndex),
                );
                setHoveredIndex(clampedIndex);
              }}
            >
              {yTicks.map((tick) => (
                <g key={`y-${tick.label}-${tick.y}`}>
                  <line
                    x1={CHART_PADDING.left}
                    y1={tick.y}
                    x2={width - CHART_PADDING.right}
                    y2={tick.y}
                    stroke={`${colors.primary.light}2b`}
                    strokeWidth="1"
                  />
                  <text
                    x={CHART_PADDING.left - 8}
                    y={tick.y + 3}
                    textAnchor="end"
                    fontSize="12"
                    fill={colors.text.secondary}
                  >
                    {tick.label}
                  </text>
                </g>
              ))}

              <line
                x1={CHART_PADDING.left}
                y1={CHART_PADDING.top}
                x2={CHART_PADDING.left}
                y2={height - CHART_PADDING.bottom}
                stroke={`${colors.primary.light}55`}
                strokeWidth="2"
              />

              <line
                x1={CHART_PADDING.left}
                y1={height - CHART_PADDING.bottom}
                x2={width - CHART_PADDING.right}
                y2={height - CHART_PADDING.bottom}
                stroke={`${colors.primary.light}55`}
                strokeWidth="2"
              />

              {xTickIndices.map((index) => {
                const point = chartPoints[index];
                const label = data[index]?.label || "";
                if (!point) return null;

                const isFirstTick = index === xTickIndices[0];
                const isLastTick =
                  index === xTickIndices[xTickIndices.length - 1];
                const textAnchor = isFirstTick
                  ? "start"
                  : isLastTick
                    ? "end"
                    : "middle";
                const labelX = isFirstTick
                  ? point.x + 2
                  : isLastTick
                    ? point.x - 2
                    : point.x;

                return (
                  <g key={`x-${index}`}>
                    <line
                      x1={point.x}
                      y1={height - CHART_PADDING.bottom}
                      x2={point.x}
                      y2={height - CHART_PADDING.bottom + 5}
                      stroke={`${colors.text.secondary}99`}
                      strokeWidth="1.5"
                    />
                    <text
                      x={labelX}
                      y={height - 7}
                      textAnchor={textAnchor}
                      fontSize="12"
                      fill={colors.text.secondary}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              <polyline
                fill="none"
                stroke={color}
                strokeWidth="4"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={points}
              />
              {enableHoverDetails && hoveredPoint ? (
                <>
                  <line
                    x1={hoveredPoint.x}
                    y1={CHART_PADDING.top}
                    x2={hoveredPoint.x}
                    y2={height - CHART_PADDING.bottom}
                    stroke={`${colors.text.secondary}55`}
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx={hoveredPoint.x}
                    cy={hoveredPoint.y}
                    r="6"
                    fill={colors.background.paper}
                    stroke={color}
                    strokeWidth="3"
                  />
                </>
              ) : null}
            </svg>
          </Box>
        </Box>
      ) : (
        <Typography sx={{ color: colors.text.secondary, fontSize: "0.82rem" }}>
          Need at least 2 records to show trend.
        </Typography>
      )}

      <Typography
        sx={{
          color: colors.text.secondary,
          fontSize: "0.75rem",
          mt: 0.8,
        }}
      >
        {hoveredData && enableHoverDetails
          ? `${hoveredData.label}: ${hoveredData.value.toFixed(1)} ${unit}`
          : data.length
            ? `From ${data[0].label} to ${data[data.length - 1].label}`
            : ""}
      </Typography>
    </Box>
  );
}

export default function ProfileTrendCharts({
  history,
}: ProfileTrendChartsProps) {
  const sortedHistory = [...history].sort(
    (a, b) =>
      new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime(),
  );

  const bmiData = sortedHistory.map((item) => ({
    label: new Date(item.recordedAt).toLocaleDateString("en-GB"),
    value: item.bmi,
  }));

  const weightData = sortedHistory.map((item) => ({
    label: new Date(item.recordedAt).toLocaleDateString("en-GB"),
    value: item.weight,
  }));

  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: colors.background.paper,
        borderRadius: 3,
        p: { xs: 2, sm: 3 },
        boxShadow: `0 4px 18px ${colors.primary.main}18`,
        border: `1px solid ${colors.primary.light}44`,
      }}
    >
      <Typography
        variant="h6"
        sx={{ color: colors.primary.dark, fontWeight: 700, mb: 1.8 }}
      >
        Weight & BMI Trends
      </Typography>

      {sortedHistory.length ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 1.5,
          }}
        >
          <SimpleLineChart
            title="BMI Trend"
            unit="BMI"
            color={colors.primary.main}
            data={bmiData}
            enableHoverDetails
          />
          <SimpleLineChart
            title="Weight Trend"
            unit="kg"
            color={colors.accent.main}
            data={weightData}
            enableHoverDetails
          />
        </Box>
      ) : (
        <Typography sx={{ color: colors.text.secondary }}>
          No BMI history yet. Update your profile over time to see graph trends.
        </Typography>
      )}
    </Box>
  );
}
