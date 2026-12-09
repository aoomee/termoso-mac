import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface Props {
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
}

export function EmptyState({ icon, title, description, action, compact }: Props) {
  return (
    <Box
      sx={{
        textAlign: "center",
        my: compact ? 0 : "auto",
        py: compact ? 4 : 8,
        px: 2,
        color: "text.secondary",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {icon && (
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: "20px",
            bgcolor: "surface.high",
            border: 1,
            borderColor: "border.light",
            boxShadow: "0 6px 20px rgba(15, 23, 42, 0.06)",
            display: "grid",
            placeItems: "center",
            mb: 2.25,
            "& svg": { fontSize: 28, color: "text.primary" },
          }}
        >
          {icon}
        </Box>
      )}
      <Typography variant="h4" color="text.primary" sx={{ letterSpacing: "-0.015em" }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body1" sx={{ mt: 0.75, maxWidth: 360, lineHeight: 1.6 }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ mt: 2.75 }}>{action}</Box>}
    </Box>
  );
}
