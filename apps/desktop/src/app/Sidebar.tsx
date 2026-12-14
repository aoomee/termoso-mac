import {
  Box,
  CircularProgress,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from "@mui/material";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import KeyRoundedIcon from "@mui/icons-material/KeyRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import CloudDoneRoundedIcon from "@mui/icons-material/CloudDoneRounded";
import CloudSyncRoundedIcon from "@mui/icons-material/CloudSyncRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import type { ReactNode } from "react";
import { useAccount, useAppInfo } from "@/ipc/hooks";
import type { AccountStatus } from "@/ipc/types";
import { sizes } from "@/theme/theme";
import { useTerminal } from "@/terminal/store";
import { goToSection, goToSettings, goToSftp, isSftpTab, useNav, type Section } from "./navigation";
import { tr, msg } from "@/i18n";

interface Item {
  id: Section | "sftp" | "settings";
  label: string;
  icon: ReactNode;
}

const items: Item[] = [
  { id: "hosts", label: msg("Hosts"), icon: <DnsRoundedIcon fontSize="small" /> },
  { id: "sftp", label: msg("SFTP"), icon: <FolderRoundedIcon fontSize="small" /> },
  { id: "keychain", label: msg("Keychain"), icon: <KeyRoundedIcon fontSize="small" /> },
  {
    id: "forwarding",
    label: msg("Port Forwarding"),
    icon: <SwapHorizRoundedIcon fontSize="small" />,
  },
  { id: "snippets", label: msg("Snippets"), icon: <CodeRoundedIcon fontSize="small" /> },
  {
    id: "knownHosts",
    label: msg("Known Hosts"),
    icon: <VerifiedUserRoundedIcon fontSize="small" />,
  },
  { id: "logs", label: msg("Logs"), icon: <ArticleRoundedIcon fontSize="small" /> },
];

export function Sidebar({ width = sizes.sidebar }: { width?: number }) {
  const section = useNav((s) => s.section);
  const settingsOpen = useNav((s) => s.settingsOpen);
  const sftp = useTerminal((s) => isSftpTab(s.activeTabId));
  const { data: info } = useAppInfo();
  const { data: account } = useAccount();

  return (
    <Box
      component="nav"
      sx={{
        width,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        bgcolor: "surface.lowest",
      }}
    >
      <List
        disablePadding
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 0.75,
          pt: 0.5,
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        {items.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            selected={item.id === "sftp" ? sftp : !sftp && section === item.id}
            onClick={() =>
              item.id === "sftp"
                ? goToSftp()
                : item.id === "settings"
                  ? goToSettings()
                  : goToSection(item.id)
            }
          />
        ))}
      </List>
      <Box
        sx={{
          px: 0.75,
          pb: 0.75,
          pt: 0.75,
          mt: 0.5,
          borderTop: 1,
          borderColor: "border.light",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <NavItem
          item={{
            id: "settings",
            label: tr("Settings"),
            icon: <SettingsRoundedIcon fontSize="small" />,
          }}
          selected={settingsOpen}
          onClick={() => goToSettings()}
        />
        <Tooltip title={footerTip(account)} placement="right">
          <ListItemButton
            onClick={() => goToSettings("account")}
            sx={{
              flex: "0 0 auto",
              mb: 0,
              py: 0.625,
              px: 1.25,
              gap: 1,
              alignItems: "center",
              borderRadius: "14px",
            }}
          >
            <FooterIcon account={account} />
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" noWrap sx={{ fontWeight: 500 }}>
                {account?.account
                  ? account.account.displayName?.trim() || account.account.email
                  : tr("Local vault")}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                noWrap
                sx={{ display: "block", lineHeight: 1.3 }}
              >
                {footerLine(account, info?.version)}
              </Typography>
            </Box>
          </ListItemButton>
        </Tooltip>
      </Box>
    </Box>
  );
}

function NavItem({
  item,
  selected,
  onClick,
}: {
  item: Item;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <ListItemButton
      selected={selected}
      onClick={onClick}
      sx={(t) => ({
        flex: "0 0 auto",
        mb: 0,
        height: 34,
        px: 1.5,
        borderRadius: "999px",
        transition:
          "background-color 180ms cubic-bezier(0.2, 0, 0, 1), box-shadow 180ms cubic-bezier(0.2, 0, 0, 1), color 180ms cubic-bezier(0.2, 0, 0, 1)",
        "&.Mui-selected": {
          bgcolor: t.palette.mode === "dark" ? "surface.high" : "surface.base",
          boxShadow:
            "0 1px 3px rgba(15, 23, 42, 0.07), 0 0 0 1px var(--mui-palette-border-light)",
          "&:hover": {
            bgcolor: t.palette.mode === "dark" ? "surface.high" : "surface.base",
          },
        },
      })}
    >
      <ListItemIcon
        sx={{
          minWidth: 28,
          color: selected ? "primary.main" : "text.secondary",
          "& svg": { fontSize: 17 },
        }}
      >
        {item.icon}
      </ListItemIcon>
      <ListItemText
        primary={tr(item.label)}
        slotProps={{
          primary: {
            variant: "body2",
            sx: {
              fontSize: "0.84rem",
              fontWeight: selected ? 600 : 500,
              color: selected ? "text.primary" : "text.secondary",
            },
          },
        }}
      />
    </ListItemButton>
  );
}

function footerTip(a: AccountStatus | undefined): string {
  if (!a?.account) return tr("Offline vault — open Settings › Account to connect to a server");
  const s = a.sync;
  if (s.state === "error") return s.lastError ?? tr("Sync error");
  if (s.state === "syncing") return tr("Syncing…");
  if (s.state === "offline") return tr("Server unreachable — working offline");
  return s.lastSyncAt
    ? tr("Synced {toLocaleString}", { toLocaleString: new Date(s.lastSyncAt).toLocaleString() })
    : tr("Signed in");
}

function footerLine(a: AccountStatus | undefined, version: string | undefined): string {
  const v = version ? `v${version}` : "…";
  if (!a?.account) return tr("{v} · not synced", { v });
  switch (a.sync.state) {
    case "syncing":
      return tr("{v} · syncing", { v });
    case "offline":
      return tr("{v} · offline", { v });
    case "error":
      return tr("{v} · sync error", { v });
    case "idle":
      return `${v} · ${a.sync.realtime ? tr("live") : tr("Synced")}`;
  }
}

function FooterIcon({ account }: { account: AccountStatus | undefined }) {
  const sx = { color: "text.secondary" } as const;
  if (!account?.account) return <CloudOffRoundedIcon fontSize="small" sx={sx} />;
  switch (account.sync.state) {
    case "syncing":
      return <CircularProgress size={18} thickness={5} />;
    case "offline":
      return <CloudSyncRoundedIcon fontSize="small" sx={sx} />;
    case "error":
      return <ErrorOutlineRoundedIcon fontSize="small" color="error" />;
    case "idle":
      return <CloudDoneRoundedIcon fontSize="small" color="primary" />;
  }
}
