# Theme and Color Scheme

This folder contains the central color palette and MUI theme configuration for the GYM-Bros app.

- `colors.ts`: Central color definitions for primary, secondary, error, warning, info, success, background, text, divider, and accent colors. Use these for consistent color usage across all pages and components.
- `theme.ts`: MUI theme setup using the color palette. Import and use this theme with MUI's `ThemeProvider` in your app root for consistent styling.

## Usage Example

```tsx
import { ThemeProvider } from "@mui/material/styles";
import theme from "@/theme/theme";

<ThemeProvider theme={theme}>{/* your app */}</ThemeProvider>;
```

## Adding/Changing Colors

- Update `colors.ts` to add or modify color values.
- Reference new colors in `theme.ts` or directly in your components as needed.
