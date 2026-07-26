import { IconFilterOff } from "@tabler/icons-react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import { ExerciseBodyPart, ExerciseType } from "@/api/types";
import colors from "@/theme/colors";

export interface ExerciseFiltersProps {
  filter: { name: string; bodyPart: string; type: string };
  onChange: (filter: { name: string; bodyPart: string; type: string }) => void;
}

const bodyParts = ["", ...Object.values(ExerciseBodyPart)];
const types = ["", ...Object.values(ExerciseType)];

export default function ExerciseFilters({
  filter,
  onChange,
}: ExerciseFiltersProps) {
  const isFiltered = filter.name || filter.bodyPart || filter.type;
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 1,
        mb: 2,
        p: { xs: 1.2, sm: 2 },
        borderRadius: 3,
        background: colors.background.paper,
        border: `1px solid ${colors.primary.light}44`,
        boxShadow: `0 4px 18px ${colors.primary.main}18`,
        alignItems: "center",
      }}
    >
      <TextField
        label="Search"
        value={filter.name}
        onChange={(e) => onChange({ ...filter, name: e.target.value })}
        size="small"
        sx={{
          flex: { xs: "1 1 100%", sm: "1 1 220px" },
          background: colors.background.paper,
          borderRadius: 1,
          boxShadow: `0 1px 4px ${colors.primary.light}12`,
          color: colors.text.primary,
        }}
      />
      <TextField
        select
        label="Body Part"
        value={filter.bodyPart}
        onChange={(e) => onChange({ ...filter, bodyPart: e.target.value })}
        size="small"
        sx={{
          flex: { xs: "1 1 calc(50% - 8px)", sm: "0 0 160px" },
          background: colors.background.paper,
          borderRadius: 1,
          boxShadow: `0 1px 4px ${colors.primary.light}12`,
          color: colors.text.primary,
        }}
      >
        {bodyParts.map((part) => (
          <MenuItem key={part} value={part}>
            {part
              ? part.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
              : "All"}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        label="Type"
        value={filter.type}
        onChange={(e) => onChange({ ...filter, type: e.target.value })}
        size="small"
        sx={{
          flex: { xs: "1 1 calc(50% - 8px)", sm: "0 0 140px" },
          background: colors.background.paper,
          borderRadius: 1,
          boxShadow: `0 1px 4px ${colors.primary.light}12`,
          color: colors.text.primary,
        }}
      >
        {types.map((type) => (
          <MenuItem key={type} value={type}>
            {type ? type.charAt(0).toUpperCase() + type.slice(1) : "All"}
          </MenuItem>
        ))}
      </TextField>
      {isFiltered && (
        <IconButton
          aria-label="Clear all filters"
          onClick={() => onChange({ name: "", bodyPart: "", type: "" })}
          sx={{
            mr: 1,
            color: colors.primary.main,
            background: colors.primary.light + "11",
            borderRadius: 1,
            "&:hover": {
              background: colors.primary.light + "22",
              color: colors.primary.dark,
            },
            transition: "background 0.2s, color 0.2s",
          }}
          size="medium"
        >
          <IconFilterOff size={26} />
        </IconButton>
      )}
    </Box>
  );
}
