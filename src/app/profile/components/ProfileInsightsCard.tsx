import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import colors from "@/theme/colors";

interface ProfileInsightsCardProps {
  heightCm: string;
  weightKg: string;
}

export default function ProfileInsightsCard({
  heightCm,
  weightKg,
}: ProfileInsightsCardProps) {
  const height = Number(heightCm);
  const weight = Number(weightKg);
  const hasValidInputs =
    Number.isFinite(height) &&
    Number.isFinite(weight) &&
    height > 0 &&
    weight > 0;

  const minHealthyBmi = 18.5;
  const maxHealthyBmi = 24.9;

  const heightM = hasValidInputs ? height / 100 : 0;
  const currentBmi = hasValidInputs ? weight / (heightM * heightM) : 0;
  const healthyMinWeight = hasValidInputs
    ? minHealthyBmi * (heightM * heightM)
    : 0;
  const healthyMaxWeight = hasValidInputs
    ? maxHealthyBmi * (heightM * heightM)
    : 0;

  const bmiLabel = !hasValidInputs
    ? "Add height and weight"
    : currentBmi < 18.5
      ? "Underweight"
      : currentBmi < 25
        ? "Healthy"
        : currentBmi < 30
          ? "Overweight"
          : "Obese";

  const weightDeltaText = !hasValidInputs
    ? "Add your height and weight to see recommendation."
    : currentBmi > maxHealthyBmi
      ? `Lose ${(weight - healthyMaxWeight).toFixed(1)} kg to reach healthy BMI.`
      : currentBmi < minHealthyBmi
        ? `Gain ${(healthyMinWeight - weight).toFixed(1)} kg to reach healthy BMI.`
        : "Perfect zone: your current weight is in the healthy BMI range.";

  const targetWeightRangeText = hasValidInputs
    ? `${healthyMinWeight.toFixed(1)} kg - ${healthyMaxWeight.toFixed(1)} kg`
    : "-";

  return (
    <Box
      sx={{
        gridColumn: { xs: "1", sm: "1 / -1" },
        borderRadius: 2,
        border: `1px solid ${colors.primary.light}44`,
        bgcolor: `${colors.accent.light}10`,
        p: { xs: 1.5, sm: 2 },
      }}
    >
      <Typography
        variant="subtitle1"
        sx={{
          color: colors.primary.dark,
          fontWeight: 700,
          mb: 1.2,
        }}
      >
        Profile Insights
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: 1.5,
          mb: 1.5,
        }}
      >
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Current BMI
          </Typography>
          <Typography sx={{ fontWeight: 700, color: colors.text.primary }}>
            {hasValidInputs ? `${currentBmi.toFixed(1)} (${bmiLabel})` : "-"}
          </Typography>
        </Box>
        <Box>
          <Typography
            sx={{ color: colors.text.secondary, fontSize: "0.78rem" }}
          >
            Target BMI Range
          </Typography>
          <Typography sx={{ fontWeight: 700, color: colors.text.primary }}>
            18.5 - 24.9
          </Typography>
        </Box>
      </Box>

      <Typography
        sx={{
          color: colors.text.secondary,
          fontSize: "0.86rem",
          mb: 0.8,
        }}
      >
        Target Weight Range: {targetWeightRangeText}
      </Typography>

      <Box
        sx={{
          borderRadius: 1.5,
          border: `1px solid ${colors.primary.light}44`,
          bgcolor: colors.background.paper,
          p: 1.2,
        }}
      >
        <Typography sx={{ color: colors.text.primary, fontWeight: 600 }}>
          {weightDeltaText}
        </Typography>
      </Box>
    </Box>
  );
}
