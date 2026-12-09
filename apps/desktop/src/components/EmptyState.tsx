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
        py: compact ? 3 : 6,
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
            width: 54,
            height: 54,
            borderRadius: "16px",
            bgcolor: "surface.high",
            border: 1,
            borderColor: "border.light",
            boxShadow: "0 4px 14px rgba(15, 23, 42, 0.06)",
            display: "grid",
            placeItems: "center",
            mb: 1.75,
            "& svg": { fontSize: 24, color: "text.primary" },
          }}
        >
          {icon}
        </Box>
      )}
      <Typography variant="h4" color="text.primary" sx={{ letterSpacing: "-0.015em" }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" sx={{ mt: 0.75, maxWidth: 420, lineHeight: 1.6 }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ mt: 2 }}>{action}</Box>}
    </Box>
  );
}
