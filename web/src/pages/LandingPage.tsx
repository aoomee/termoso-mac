import { useState, type ReactNode } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  Link,
  Stack,
  Typography,
  alpha,
} from "@mui/material";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import { useAuthState } from "@/auth/store";
import { useServerInfo } from "@/api/hooks";
import { msg, tr, trx } from "@/i18n";
import { accent, monoFontFamily } from "@/theme/theme";

import {
  CabinetButton,
  Card,
  Section,
  SectionTitle,
  IOS_SIDELOAD,
  LandingFooter,
  LandingHeader,
  RELEASES,
  SELF_HOSTING,
} from "./landing/Shell";

const PLATFORMS = ["macOS", "Linux", "Windows", "Android", "iOS"];

// ───────────────────────────── content ─────────────────────────────

const terminalPoints = [
  {
    title: msg("Connect with one click"),
    text: msg(
      "Hosts remember address, port, credentials, jump host and proxy. Type to search, press Enter to connect.",
    ),
  },
  {
    title: msg("Autocomplete and shell history"),
    text: msg(
      "Shell integration marks every prompt; suggestions come from your own history and snippets, never from a cloud.",
    ),
  },
  {
    title: msg("Tabs, splits and broadcast"),
    text: msg(
      "Up to sixteen panes per tab with a draggable divider, input broadcast to all of them, tabs you can drag to reorder.",
    ),
  },
  {
    title: msg("Themes and fonts"),
    text: msg(
      "Sixty-four terminal themes, per-host colors, bundled Nerd Fonts, distro icons detected on first login.",
    ),
  },
];

const teamPoints: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: <FolderOutlinedIcon />,
    title: msg("Shared vaults"),
    text: msg(
      "Each vault has its own key, sealed to every member's public key. Rotate on removal.",
    ),
  },
  {
    icon: <GroupsOutlinedIcon />,
    title: msg("Roles and invites"),
    text: msg(
      "Owner, manager, member. Invite by email; revoke access from the cabinet at any time.",
    ),
  },
  {
    icon: <DevicesOutlinedIcon />,
    title: msg("Device approval"),
    text: msg("A new device signs in only after a confirmation from an already trusted one."),
  },
];

const tools: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: <KeyOutlinedIcon />,
    title: msg("Keychain"),
    text: msg(
      "Generate Ed25519, ECDSA and RSA keys, import existing ones, export a public key to a host in one action. Works with your system ssh-agent.",
    ),
  },
  {
    icon: <SwapHorizOutlinedIcon />,
    title: msg("SFTP and port forwarding"),
    text: msg(
      "Two-pane SFTP with queued transfers and permissions editing. Local, remote and dynamic tunnels with live status.",
    ),
  },
  {
    icon: <CodeOutlinedIcon />,
    title: msg("Snippets and logs"),
    text: msg(
      "Snippet packages with variables, run straight into a live session. Session logs with bookmarks, stored where you decide.",
    ),
  },
];

const security: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: <LockOutlinedIcon />,
    title: msg("End-to-end encrypted"),
    text: msg(
      "Hosts, keys and passwords are encrypted on your device with XChaCha20-Poly1305. The server only ever stores ciphertext.",
    ),
  },
  {
    icon: <ShieldOutlinedIcon />,
    title: msg("OPAQUE sign-in"),
    text: msg(
      "Your password is never sent anywhere — not even hashed. TOTP, security keys and a 24-word recovery key on top.",
    ),
  },
  {
    icon: <VisibilityOffOutlinedIcon />,
    title: msg("Zero telemetry"),
    text: msg(
      "No analytics, crash reporting or hidden network calls. Metrics are opt-in and visible only to whoever runs the server.",
    ),
  },
  {
    icon: <DnsOutlinedIcon />,
    title: msg("Your server, your rules"),
    text: msg(
      "One Docker Compose file: PostgreSQL, Redis, S3-compatible storage. Or use the free cloud. Or stay entirely offline.",
    ),
  },
  {
    icon: <HistoryOutlinedIcon />,
    title: msg("Auditable by design"),
    text: msg(
      "AGPL-3.0. Every request the client makes is in the repository; the protocol is documented and testable.",
    ),
  },
  {
    icon: <KeyOutlinedIcon />,
    title: msg("Post-quantum ready"),
    text: msg(
      "ML-KEM hybrid key exchange for SSH where the server supports it, with a badge in the tab so you can see it.",
    ),
  },
];

const steps = [
  {
    n: "01",
    title: msg("Deploy the server"),
    text: msg("Clone the repository, set a few environment variables and start the stack."),
    code: "docker compose up -d",
  },
  {
    n: "02",
    title: msg("Create an account"),
    text: msg(
      "Sign up in this cabinet. Your password never leaves the browser; keep the recovery key somewhere safe.",
    ),
    code: null,
  },
  {
    n: "03",
    title: msg("Connect the app"),
    text: msg(
      "Install the desktop or mobile app, point it at your server URL and sign in. Hosts sync encrypted.",
    ),
    code: null,
  },
];

const faq = [
  {
    q: msg("Is Termoso free?"),
    a: msg(
      "Yes. The client and the server are open source under AGPL-3.0. There are no tiers, seats or paid features; the same build serves one person and a whole team.",
    ),
  },
  {
    q: msg("Do I need an account?"),
    a: msg(
      "No. Every app works fully offline with a local encrypted vault. An account only adds sync between devices and sharing with a team.",
    ),
  },
  {
    q: msg("Where is my data stored?"),
    a: msg(
      "On your device, encrypted. If you sign in, an encrypted copy is kept on the server you chose — your own or the hosted one — and the server cannot decrypt it.",
    ),
  },
  {
    q: msg("Can the server operator read my passwords?"),
    a: msg(
      "No. Keys are derived from your password on the device and never leave it. What the server receives is ciphertext, plus the metadata needed to sync it.",
    ),
  },
  {
    q: msg("Does the app phone home?"),
    a: msg(
      "Never on its own. The only network calls are to the SSH hosts you connect to, the server you signed in to, and an update check you start yourself.",
    ),
  },
  {
    q: msg("What if I lose my password?"),
    a: msg(
      "Use the 24-word recovery key created at sign-up. Nobody else can reset it for you — that is the point.",
    ),
  },
];

// ───────────────────────────── pieces ─────────────────────────────

function IconBox({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        width: 40,
        height: 40,
        borderRadius: 2.5,
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        bgcolor: alpha(accent.main, 0.12),
        color: "primary.main",
        "& svg": { fontSize: 22 },
      }}
    >
      {children}
    </Box>
  );
}

function PlatformChip({ label }: { label: string }) {
  return (
    <Box
      sx={{
        px: 1.5,
        height: 30,
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        borderRadius: 999,
        bgcolor: "surface.high",
        color: "text.primary",
        fontSize: 13,
        fontWeight: 500,
        border: 1,
        borderColor: "border.light",
      }}
    >
      {label}
    </Box>
  );
}

/** Frame shared by every mock window. */
function Window({ children, sx }: { children: ReactNode; sx?: Record<string, unknown> }) {
  return (
    <Box
      aria-hidden
      sx={{
        borderRadius: 3,
        bgcolor: "surface.base",
        overflow: "hidden",
        border: 1,
        borderColor: "border.basic",
        boxShadow: "0 30px 80px -20px rgba(0,0,0,0.55)",
        fontSize: 12,
        userSelect: "none",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

function TitleBar({ tabs, active = 0 }: { tabs: string[]; active?: number }) {
  return (
    <Box
      sx={{
        height: 38,
        display: "flex",
        alignItems: "center",
        gap: 0.5,
        px: 1.5,
        bgcolor: "surface.lowest",
        overflow: "hidden",
      }}
    >
      {tabs.map((t, i) => (
        <Box
          key={t}
          sx={{
            whiteSpace: "nowrap",
            flexShrink: i === active ? 0 : 1,
            minWidth: 0,
            overflow: "hidden",
            textOverflow: "ellipsis",
            px: 1.25,
            py: 0.5,
            borderRadius: 1,
            bgcolor: i === active ? "surface.high" : "transparent",
            color: i === active ? "text.primary" : "text.secondary",
            display: "flex",
            alignItems: "center",
            gap: 0.75,
          }}
        >
          {i === active && i > 1 && (
            <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "primary.main" }} />
          )}
          {t}
        </Box>
      ))}
      <Box sx={{ ml: "auto", display: "flex", alignItems: "center", gap: 0.5 }}>
        <Box
          sx={{
            width: 20,
            height: 20,
            borderRadius: 1.25,
            bgcolor: "primary.dark",
            color: "primary.contrastText",
            display: "grid",
            placeItems: "center",
            fontSize: 10,
            fontWeight: 700,
            boxShadow: `0 0 0 2px var(--mui-palette-surface-lowest), 0 0 0 3px ${accent.main}`,
          }}
        >
          A
        </Box>
        <Box
          sx={{
            ml: 0.5,
            width: 22,
            height: 20,
            borderRadius: "0 5px 5px 0",
            bgcolor: "surface.highest",
            color: "text.secondary",
            display: "grid",
            placeItems: "center",
            fontSize: 14,
          }}
        >
          +
        </Box>
      </Box>
    </Box>
  );
}

const MOCK_HOSTS: { name: string; sub: string; color: string; glyph: string }[] = [
  { name: "prod-api-01", sub: "deploy · 10.0.1.12", color: "#E95420", glyph: "U" },
  { name: "db-primary", sub: "postgres · 10.0.2.5", color: "#336791", glyph: "P" },
  { name: "edge-eu-west", sub: "root · edge.example.io", color: "#0D597F", glyph: "A" },
  { name: "build-runner", sub: "ci · 10.0.3.40", color: "#A81D33", glyph: "D" },
  { name: "bastion", sub: "ops · bastion.example.io", color: "#EE0000", glyph: "R" },
  { name: "nas", sub: "admin · 192.168.1.20", color: "#FCC624", glyph: "L" },
];

/** Hosts screen — the first thing the app shows. */
function HostsMock() {
  const nav = [
    tr("Hosts"),
    tr("Keychain"),
    tr("Port forwarding"),
    tr("Snippets"),
    tr("Known hosts"),
    tr("Logs"),
  ];
  return (
    <Window>
      <TitleBar tabs={[tr("Vaults"), "SFTP"]} />
      <Box sx={{ display: "flex", minHeight: { xs: 300, md: 340 } }}>
        <Box
          sx={{
            width: 148,
            flexShrink: 0,
            p: 1,
            display: { xs: "none", sm: "flex" },
            flexDirection: "column",
            gap: 0.25,
            bgcolor: "surface.lowest",
          }}
        >
          {nav.map((l, i) => (
            <Box
              key={l}
              sx={{
                px: 1.25,
                py: 0.75,
                borderRadius: 1,
                bgcolor: i === 0 ? "surface.high" : "transparent",
                color: i === 0 ? "text.primary" : "text.secondary",
              }}
            >
              {l}
            </Box>
          ))}
        </Box>
        <Box sx={{ flex: 1, p: 2, minWidth: 0 }}>
          <Box
            sx={{
              height: 32,
              borderRadius: 1.5,
              bgcolor: "surface.high",
              display: "flex",
              alignItems: "center",
              px: 1.5,
              color: "text.disabled",
              mb: 2,
            }}
          >
            {tr("Search or type user@host to connect")}
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mb: 1, fontWeight: 600 }}
          >
            {tr("Groups")}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(3, 1fr)" },
              gap: 1,
              mb: 2,
            }}
          >
            {[
              [tr("Production"), tr("6 hosts")],
              [tr("Staging"), tr("3 hosts")],
              [tr("Home lab"), tr("4 hosts")],
            ].map(([n, c]) => (
              <Box
                key={n}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1,
                  borderRadius: 1.5,
                  bgcolor: "surface.high",
                }}
              >
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: 1,
                    bgcolor: "surface.highest",
                    color: "text.secondary",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <FolderOutlinedIcon sx={{ fontSize: 16 }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Box sx={{ fontWeight: 600 }}>{n}</Box>
                  <Box sx={{ color: "text.disabled", fontSize: 11 }}>{c}</Box>
                </Box>
              </Box>
            ))}
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mb: 1, fontWeight: 600 }}
          >
            {tr("Hosts")}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(3, 1fr)" },
              gap: 1,
            }}
          >
            {MOCK_HOSTS.map((h) => (
              <Box
                key={h.name}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  p: 1,
                  borderRadius: 1.5,
                  bgcolor: "surface.high",
                }}
              >
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: 1,
                    bgcolor: h.color,
                    color: "#fff",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                >
                  {h.glyph}
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Box sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>{h.name}</Box>
                  <Box
                    sx={{
                      color: "text.disabled",
                      fontSize: 11,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {h.sub}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Window>
  );
}

function Prompt({ cmd }: { cmd: ReactNode }) {
  return (
    <Box component="span" sx={{ display: "block" }}>
      <Box component="span" sx={{ color: "#5FD0A4" }}>
        deploy@prod-api-01
      </Box>
      <Box component="span" sx={{ color: "#5AA9E6" }}>
        {" "}
        ~/app
      </Box>{" "}
      $ {cmd}
    </Box>
  );
}

/** Terminal with the autocomplete popup open. */
function TerminalMock() {
  const dim = (s: string) => (
    <Box component="span" sx={{ display: "block", color: "#8D91A5" }}>
      {s}
    </Box>
  );
  return (
    <Window>
      <TitleBar tabs={[tr("Vaults"), "SFTP", "prod-api-01", "db-primary"]} active={2} />
      <Box
        sx={{
          position: "relative",
          minHeight: 340,
          bgcolor: "#0F1320",
          color: "#E4E7F0",
          p: 2,
          fontFamily: monoFontFamily,
          fontSize: { xs: 11.5, sm: 12.5 },
          lineHeight: 1.7,
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        <Prompt cmd="git pull --ff-only" />
        {dim("Updating 3f1c9e2..a81d0f7")}
        {dim("Fast-forward")}
        {dim(" src/server.rs | 14 ++++++++------")}
        <Prompt cmd="cargo build --release" />
        {dim("   Compiling termoso-server v0.1.0")}
        {dim("    Finished `release` profile in 41.2s")}
        <Prompt
          cmd={
            <>
              sys
              <Box
                component="span"
                sx={{
                  display: "inline-block",
                  width: 7,
                  height: 14,
                  bgcolor: "#E4E7F0",
                  verticalAlign: "-2px",
                }}
              />
            </>
          }
        />
        <Box
          sx={{
            position: "absolute",
            left: { xs: 16, sm: 196 },
            top: 196,
            width: { xs: "calc(100% - 32px)", sm: 340 },
            maxWidth: 340,
            whiteSpace: "nowrap",
            borderRadius: 1.5,
            bgcolor: "#1C2032",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
            overflow: "hidden",
            fontFamily: "inherit",
          }}
        >
          {(
            [
              ["systemctl restart api", "history · 2 min ago"],
              ["systemctl status api", "history"],
              ["sysctl -a | grep vm.", "snippet · Tuning"],
            ] as [string, string][]
          ).map(([c, s], i) => (
            <Box
              key={c}
              sx={{
                px: 1.5,
                py: 0.75,
                display: "flex",
                justifyContent: "space-between",
                gap: 2,
                bgcolor: i === 0 ? alpha(accent.main, 0.18) : "transparent",
              }}
            >
              <Box component="span">
                <Box component="span" sx={{ color: "#5FD0A4" }}>
                  sys
                </Box>
                {c.slice(3)}
              </Box>
              <Box component="span" sx={{ color: "#8D91A5", fontSize: 11, whiteSpace: "nowrap" }}>
                {s}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Window>
  );
}

/** Team vault with members, as seen in the cabinet. */
function TeamMock() {
  const members: [string, string, string][] = [
    ["Alex Ivanov", tr("Owner"), "#0071E3"],
    ["Mia Chen", tr("Manager"), "#5AA9E6"],
    ["Omar Haddad", tr("Member"), "#F8AA4B"],
    ["Sara Kim", tr("Member"), "#C86DD7"],
  ];
  return (
    <Window>
      <TitleBar tabs={[tr("Vaults"), "SFTP"]} />
      <Box sx={{ p: 2.5, minHeight: 300 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: alpha(accent.main, 0.16),
              color: "primary.main",
              display: "grid",
              placeItems: "center",
            }}
          >
            <FolderOutlinedIcon sx={{ fontSize: 20 }} />
          </Box>
          <Box>
            <Box sx={{ fontWeight: 600, fontSize: 14 }}>{tr("Production")}</Box>
            <Box sx={{ color: "text.disabled" }}>
              {tr("Team vault · 6 hosts · 3 keys · key v4")}
            </Box>
          </Box>
          <Box
            sx={{
              ml: "auto",
              px: 1.5,
              py: 0.5,
              borderRadius: 999,
              bgcolor: "primary.main",
              color: "primary.contrastText",
              fontWeight: 600,
            }}
          >
            {tr("Invite")}
          </Box>
        </Box>
        <Box sx={{ borderRadius: 2.25, bgcolor: "surface.high", overflow: "hidden" }}>
          {members.map(([n, r, c], i) => (
            <Box
              key={n}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
                px: 1.5,
                py: 1.125,
                borderTop: i ? 1 : 0,
                borderColor: "border.light",
              }}
            >
              <Box
                sx={{
                  width: 26,
                  height: 26,
                  borderRadius: 999,
                  bgcolor: c,
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 700,
                  fontSize: 11,
                }}
              >
                {n[0]}
              </Box>
              <Box sx={{ flex: 1, fontWeight: 500 }}>{n}</Box>
              <Box
                sx={{
                  px: 1,
                  py: 0.25,
                  borderRadius: 999,
                  bgcolor: "surface.highest",
                  color: "text.secondary",
                  fontSize: 11,
                }}
              >
                {r}
              </Box>
              <Box sx={{ color: "text.disabled", fontSize: 11 }}>
                {i === 3 ? tr("key pending") : tr("sealed")}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Window>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Box sx={{ textAlign: "center", px: 2, py: 2.5 }}>
      <Typography
        variant="h3"
        component="div"
        sx={{ fontSize: { xs: "1.5rem", md: "1.75rem" }, letterSpacing: "-0.02em" }}
      >
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        {label}
      </Typography>
    </Box>
  );
}

// ───────────────────────────── page ─────────────────────────────

/**
 * Button into the cabinet. Same-origin deployments route client-side; when the
 * landing has its own origin (`landing_only`) the cabinet lives at `web_url`,
 * so the button becomes a plain cross-origin link.
 */

export function LandingPage() {
  const { session } = useAuthState();
  const info = useServerInfo();
  const registrationOpen = info.data?.registration_open !== false;
  const [open, setOpen] = useState<number | null>(0);

  const primaryCta = session ? (
    <CabinetButton
      to="/account"
      variant="contained"
      size="large"
      endIcon={<ArrowForwardRoundedIcon />}
    >
      {tr("Open cabinet")}
    </CabinetButton>
  ) : registrationOpen ? (
    <CabinetButton
      to="/signup"
      variant="contained"
      size="large"
      endIcon={<ArrowForwardRoundedIcon />}
    >
      {tr("Create a free account")}
    </CabinetButton>
  ) : (
    <CabinetButton
      to="/login"
      variant="contained"
      size="large"
      endIcon={<ArrowForwardRoundedIcon />}
    >
      {tr("Sign in")}
    </CabinetButton>
  );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "surface.lowest", overflowX: "hidden" }}>
      <LandingHeader />

      <Box component="main">
        {/* Hero */}
        <Box sx={{ position: "relative" }}>
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: `radial-gradient(60% 50% at 50% 0%, ${alpha(accent.main, 0.2)} 0%, transparent 70%)`,
            }}
          />
          <Container
            maxWidth="lg"
            sx={{
              position: "relative",
              pt: { xs: 8, md: 12 },
              pb: { xs: 6, md: 8 },
              textAlign: "center",
            }}
          >
            <Typography
              variant="overline"
              component="div"
              color="primary.main"
              sx={{ mb: 2.5, letterSpacing: "0.1em" }}
            >
              {tr("Open source · Self-hosted · No telemetry")}
            </Typography>
            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontSize: { xs: "2.5rem", sm: "3.25rem", md: "4rem" },
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                fontWeight: 600,
                maxWidth: 900,
                mx: "auto",
              }}
            >
              {tr("The SSH client that reports to you, not on you.")}
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mt: 3,
                fontSize: { xs: "1.0625rem", md: "1.25rem" },
                maxWidth: 640,
                mx: "auto",
                lineHeight: 1.55,
              }}
            >
              {tr(
                "Terminal, SFTP, keys and snippets in end-to-end encrypted vaults. Free cloud, your own server, or no server at all.",
              )}
            </Typography>
            <Stack
              direction="row"
              spacing={1.5}
              useFlexGap
              sx={{ mt: 4.5, justifyContent: "center", flexWrap: "wrap" }}
            >
              {primaryCta}
              <Button href="#download" variant="outlined" size="large">
                {tr("Download the app")}
              </Button>
            </Stack>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ mt: 4, justifyContent: "center", flexWrap: "wrap" }}
            >
              {PLATFORMS.map((p) => (
                <PlatformChip key={p} label={p} />
              ))}
            </Stack>

            <Box sx={{ mt: { xs: 6, md: 8 }, mx: "auto", maxWidth: 1040, textAlign: "left" }}>
              <HostsMock />
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg">
          {/* Facts strip */}
          <Box
            sx={{
              mt: { xs: 2, md: 4 },
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
              bgcolor: "surface.base",
              borderRadius: 2.25,
              border: 1,
              borderColor: "border.light",
              "& > * + *": { borderLeft: { md: 1 }, borderColor: { md: "border.light" } },
            }}
          >
            <Stat value="AGPL-3.0" label={tr("Client and server, one license")} />
            <Stat value="0" label={tr("Trackers, analytics, crash reports")} />
            <Stat value="E2E" label={tr("XChaCha20-Poly1305 on device")} />
            <Stat value={tr("1 file")} label={tr("docker compose to self-host")} />
          </Box>

          {/* Product: terminal */}
          <Section id="product">
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "4fr 7fr" },
                gap: { xs: 5, md: 8 },
                alignItems: "center",
              }}
            >
              <Box>
                <SectionTitle
                  eyebrow={tr("Terminal")}
                  title={tr("A terminal that keeps you productive")}
                  text={tr(
                    "Everything you expect from a modern SSH client — native, fast, and without a subscription in the way.",
                  )}
                />
                <Stack spacing={0}>
                  {terminalPoints.map((p, i) => (
                    <Box
                      key={p.title}
                      sx={{
                        py: 2,
                        pl: 2.5,
                        borderLeft: 2,
                        borderColor: i === 0 ? "primary.main" : "border.light",
                      }}
                    >
                      <Typography
                        variant="subtitle1"
                        sx={{ color: i === 0 ? "text.primary" : "text.secondary" }}
                      >
                        {tr(p.title)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {tr(p.text)}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
              <TerminalMock />
            </Box>
          </Section>

          {/* Product: teams */}
          <Section sx={{ pt: 0 }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "7fr 5fr" },
                gap: { xs: 5, md: 8 },
                alignItems: "center",
              }}
            >
              <Box sx={{ order: { xs: 2, md: 1 } }}>
                <TeamMock />
              </Box>
              <Box sx={{ order: { xs: 1, md: 2 } }}>
                <SectionTitle
                  eyebrow={tr("Teams")}
                  title={tr("Built for teams that own their infrastructure")}
                  text={tr(
                    "A shared vault is the single source of truth for the team. Access is cryptographic, not a checkbox on a server.",
                  )}
                />
                <Stack spacing={2.5}>
                  {teamPoints.map((p) => (
                    <Box key={p.title} sx={{ display: "flex", gap: 2 }}>
                      <IconBox>{p.icon}</IconBox>
                      <Box>
                        <Typography variant="subtitle1">{tr(p.title)}</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                          {tr(p.text)}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Section>

          {/* Product: tools */}
          <Section sx={{ pt: 0 }}>
            <SectionTitle
              eyebrow={tr("Toolbox")}
              title={tr("Keys, files, tunnels, snippets")}
              text={tr("The parts of the job around the shell, handled in the same window.")}
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 2,
              }}
            >
              {tools.map((f) => (
                <Card key={f.title}>
                  <IconBox>{f.icon}</IconBox>
                  <Typography variant="subtitle1" sx={{ mt: 2 }}>
                    {tr(f.title)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                    {tr(f.text)}
                  </Typography>
                </Card>
              ))}
            </Box>
          </Section>
        </Container>

        {/* Security */}
        <Box sx={{ position: "relative", bgcolor: "surface.base" }}>
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: `radial-gradient(50% 40% at 50% 0%, ${alpha(accent.main, 0.14)} 0%, transparent 70%)`,
            }}
          />
          <Container maxWidth="lg" sx={{ position: "relative" }}>
            <Section id="security">
              <Box sx={{ display: "grid", placeItems: "center", mb: 3 }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: 3,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: alpha(accent.main, 0.14),
                    color: "primary.main",
                    boxShadow: `0 0 0 8px ${alpha(accent.main, 0.06)}`,
                  }}
                >
                  <ShieldOutlinedIcon sx={{ fontSize: 32 }} />
                </Box>
              </Box>
              <SectionTitle
                center
                title={tr("Security you can read, not just trust")}
                text={tr(
                  "Termoso is built so that the operator of the server — even when that is you — cannot read stored hosts, keys or passwords.",
                )}
              />
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" },
                  gap: 2,
                }}
              >
                {security.map((f) => (
                  <Card key={f.title} sx={{ bgcolor: "surface.lowest" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <IconBox>{f.icon}</IconBox>
                      <Typography variant="subtitle1">{tr(f.title)}</Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                      {tr(f.text)}
                    </Typography>
                  </Card>
                ))}
              </Box>
            </Section>
          </Container>
        </Box>

        <Container maxWidth="lg">
          {/* Self-hosting */}
          <Section id="self-hosting" sx={{ pb: { xs: 5, md: 7 } }}>
            <SectionTitle
              eyebrow={tr("Self-hosting")}
              title={tr("Up and running in three steps")}
              text={tr(
                "Everything ships as containers. There is nothing to license and no account with a vendor. Prefer not to run anything? Use the free cloud, or stay offline.",
              )}
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 2,
              }}
            >
              {steps.map((s) => (
                <Card key={s.n}>
                  <Typography
                    variant="caption"
                    sx={{ fontFamily: monoFontFamily, color: "primary.main", fontWeight: 600 }}
                  >
                    {s.n}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    {tr(s.title)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                    {tr(s.text)}
                  </Typography>
                  {s.code && (
                    <Box
                      sx={{
                        mt: 2,
                        px: 1.5,
                        py: 1,
                        borderRadius: 1.5,
                        bgcolor: "surface.lowest",
                        fontFamily: monoFontFamily,
                        fontSize: "0.8125rem",
                      }}
                    >
                      <Box component="span" sx={{ color: "text.disabled" }}>
                        ${" "}
                      </Box>
                      {s.code}
                    </Box>
                  )}
                </Card>
              ))}
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
              {trx("Full instructions and the configuration reference are in the {v1}.", {
                v1: (
                  <Link href={SELF_HOSTING} target="_blank" rel="noreferrer">
                    {tr("self-hosting guide")}
                  </Link>
                ),
              })}
            </Typography>
          </Section>

          <Section id="download" sx={{ pt: 0 }}>
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                bgcolor: "surface.base",
                border: 1,
                borderColor: "border.light",
                px: { xs: 3, md: 6 },
                py: { xs: 6, md: 9 },
                textAlign: "center",
              }}
            >
              <Box
                aria-hidden
                sx={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background: `radial-gradient(50% 70% at 50% 100%, ${alpha(accent.main, 0.2)} 0%, transparent 70%)`,
                }}
              />
              <Box sx={{ position: "relative" }}>
                <Typography
                  variant="h2"
                  component="h2"
                  sx={{ fontSize: { xs: "1.75rem", md: "2.5rem" }, letterSpacing: "-0.02em" }}
                >
                  {tr("Get the app")}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mt: 1.5, maxWidth: 560, mx: "auto", fontSize: "1.0625rem" }}
                >
                  {tr(
                    "Native builds for macOS (Apple Silicon and Intel), Linux (deb, rpm, AppImage), Windows (msi, exe) and Android (apk). Updates are checked only when you ask, against your own server or GitHub.",
                  )}
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  useFlexGap
                  sx={{ mt: 4, justifyContent: "center", flexWrap: "wrap" }}
                >
                  {["macOS", "Linux", "Windows", "Android"].map((p, i) => (
                    <Button
                      key={p}
                      href={RELEASES}
                      target="_blank"
                      rel="noreferrer"
                      variant={i === 0 ? "contained" : "outlined"}
                      size="large"
                    >
                      {tr("Download for {platform}", { platform: p })}
                    </Button>
                  ))}
                </Stack>
                <Typography
                  variant="caption"
                  color="text.disabled"
                  sx={{ display: "block", mt: 2 }}
                >
                  {trx("iOS: the unsigned .ipa installs through AltStore or SideStore — {v1}.", {
                    v1: (
                      <Link href={IOS_SIDELOAD} target="_blank" rel="noreferrer" color="inherit">
                        {tr("sideloading guide")}
                      </Link>
                    ),
                  })}
                </Typography>
              </Box>
            </Box>
          </Section>

          {/* FAQ */}
          <Section id="faq" sx={{ pt: 0 }}>
            <SectionTitle center title={tr("Frequently asked questions")} />
            <Box sx={{ maxWidth: 760, mx: "auto" }}>
              {faq.map((f, i) => (
                <Accordion
                  key={f.q}
                  disableGutters
                  elevation={0}
                  expanded={open === i}
                  onChange={(_, v) => setOpen(v ? i : null)}
                  sx={{
                    bgcolor: "transparent",
                    borderBottom: 1,
                    borderColor: "border.light",
                    "&::before": { display: "none" },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreRoundedIcon />}
                    sx={{ px: 0, minHeight: 56, "& .MuiAccordionSummary-content": { my: 1.5 } }}
                  >
                    <Typography variant="subtitle1">{tr(f.q)}</Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 0, pt: 0, pb: 2.5 }}>
                    <Typography variant="body1" color="text.secondary">
                      {tr(f.a)}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Section>
        </Container>
      </Box>

      <LandingFooter />
    </Box>
  );
}
