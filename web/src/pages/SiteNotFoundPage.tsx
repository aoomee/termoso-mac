import { Box, Button, Container, Stack, Typography, alpha } from "@mui/material";
import { Link as RouterLink } from "react-router";
import { useServerInfo } from "@/api/hooks";
import { tr } from "@/i18n";
import { accent } from "@/theme/theme";
import { LandingFooter, LandingHeader, Section } from "./landing/Shell";

export function SiteNotFoundPage() {
  const info = useServerInfo();
  const hasDocs = info.data?.docs !== false;
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "surface.lowest", overflowX: "hidden" }}>
      <LandingHeader />
      <Box sx={{ position: "relative" }}>
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(60% 50% at 50% 0%, ${alpha(accent.main, 0.18)} 0%, transparent 70%)`,
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative" }}>
          <Section sx={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
            <Box sx={{ maxWidth: 640 }}>
              <Typography
                variant="overline"
                component="div"
                color="primary.main"
                sx={{ mb: 1.25, letterSpacing: "0.1em" }}
              >
                404
              </Typography>
              <Typography
                variant="h1"
                component="h1"
                sx={{ fontSize: { xs: "2.25rem", md: "3.25rem" }, letterSpacing: "-0.03em" }}
              >
                {tr("Page not found")}
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mt: 2.5, fontSize: "1.125rem", lineHeight: 1.6 }}
              >
                {tr("The address may be mistyped, or the page has moved.")}
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 4 }}>
                <Button component={RouterLink} to="/" variant="contained" size="large">
                  {tr("Back to the start")}
                </Button>
                {hasDocs && (
                  <Button component={RouterLink} to="/docs" variant="outlined" size="large">
                    {tr("Open the docs")}
                  </Button>
                )}
              </Stack>
            </Box>
          </Section>
        </Container>
      </Box>
      <LandingFooter />
    </Box>
  );
}
