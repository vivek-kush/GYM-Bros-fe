import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import colors from "@/theme/colors";
import type { DateFilterState } from "./types";

interface AnalysisFiltersProps {
  draftFilters: DateFilterState;
  appliedFilters: DateFilterState;
  onDraftChange: (next: DateFilterState) => void;
  onApply: () => void;
  onReset: () => void;
}

export default function AnalysisFilters({
  draftFilters,
  appliedFilters,
  onDraftChange,
  onApply,
  onReset,
}: AnalysisFiltersProps) {
  return (
    <Box
      sx={{
        bgcolor: colors.background.paper,
        borderRadius: 3,
        p: { xs: 2, sm: 3 },
        boxShadow: `0 4px 18px ${colors.primary.main}18`,
        border: `1px solid ${colors.primary.light}44`,
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
          md: "1fr 1fr 1fr auto auto",
        },
        gap: 1,
        alignItems: "center",
      }}
    >
      <TextField
        label="From"
        type="date"
        value={draftFilters.fromDate}
        onChange={(e) =>
          onDraftChange({ ...draftFilters, fromDate: e.target.value })
        }
        InputLabelProps={{ shrink: true }}
        size="small"
        fullWidth
      />
      <TextField
        label="To"
        type="date"
        value={draftFilters.toDate}
        onChange={(e) =>
          onDraftChange({ ...draftFilters, toDate: e.target.value })
        }
        InputLabelProps={{ shrink: true }}
        size="small"
        fullWidth
      />
      <Typography
        sx={{
          color: colors.text.secondary,
          fontSize: "0.82rem",
          px: { xs: 0, md: 1 },
        }}
      >
        {appliedFilters.fromDate || appliedFilters.toDate
          ? `Range: ${appliedFilters.fromDate || "..."} to ${appliedFilters.toDate || "..."}`
          : "Range: full history"}
      </Typography>
      <Button
        variant="contained"
        onClick={onApply}
        fullWidth
        sx={{
          background: colors.primary.main,
          "&:hover": { background: colors.primary.dark },
        }}
      >
        Apply
      </Button>
      <Button variant="outlined" onClick={onReset} fullWidth>
        Reset
      </Button>
    </Box>
  );
}
