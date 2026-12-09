import { Box, Link, Stack, Typography } from "@mui/material";
import { tr, trx } from "@/i18n";
import { Link as RouterLink, Outlet } from "react-router";
import { Logo } from "@/components/Logo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { useServerInfo } from "@/api/hooks";

export function AuthLayout() {
  const info = useServerInfo();
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "surface.lowest",
      }}
    >
      <Box
        component="header"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 2, sm: 4 },
          height: 60,
        }}
      >
        <Box
          component={RouterLink}
          to="/"
          sx={{ textDecoration: "none", color: "inherit", display: "flex" }}
        >
          <Logo size={26} />
        </Box>
        <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
          <LanguageToggle />
          <ThemeToggle />
        </Stack>
      </Box>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          px: 2,
          pt: { xs: 2, sm: 6 },
          pb: 6,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 440,
            bgcolor: "surface.base",
            borderRadius: 2.5,
            border: 1,
            borderColor: "border.light",
            boxShadow: (t) =>
              t.palette.mode === "light"
                ? "0 8px 30px rgba(15, 23, 42, 0.06)"
                : "0 12px 36px rgba(0, 0, 0, 0.32)",
            p: { xs: 3, sm: 4 },
          }}
        >
          <Outlet />
        </Box>
      </Box>
      <Box component="footer" sx={{ textAlign: "center", py: 2.5, color: "text.disabled" }}>
        <Typography variant="caption">
          {trx("{v1} · self-hosted, open source ·  {v2}", {
            v1: info.data?.name ?? tr("Termoso"),
            v2: (
              <Link
                href="https://github.com/aoomee/termoso-mac"
                target="_blank"
                rel="noreferrer"
                color="inherit"
              >
                {tr("source")}
              </Link>
            ),
          })}
        </Typography>
      </Box>
    </Box>
  );
}
