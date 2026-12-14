import { useCallback, useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Box } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { HostsPage } from "@/hosts/HostsPage";
import { SettingsDialog } from "@/settings/SettingsPage";
import { SftpPage } from "@/sftp/SftpPage";
import { ForwardingPage } from "@/forwarding/ForwardingPage";
import { SnippetsPage } from "@/snippets/SnippetsPage";
import { KeychainPage } from "@/keychain/KeychainPage";
import { KnownHostsPage } from "@/knownhosts/KnownHostsPage";
import { LogsPage } from "@/logs/LogsPage";
import { PromptHost } from "@/prompts/PromptHost";
import { TerminalWorkspace } from "@/terminal/TerminalWorkspace";
import { TerminalOverlays } from "@/terminal/TerminalOverlays";
import { DockPreviewLayer } from "@/terminal/TerminalPane";
import { PaneLayer } from "@/terminal/PaneHost";
import { dropAllTabs, startTerminalEvents, useTerminal } from "@/terminal/store";
import { startMultiplayerEvents } from "@/terminal/multiplayer";
import { startWorkspaces } from "@/terminal/workspaces";
import { RestoreBanner } from "@/terminal/RestoreBanner";
import { dropAllSftp, startSftpEvents } from "@/sftp/store";
import { startUpdateEvents } from "@/update/store";
import { UpdateBanner } from "@/update/UpdateBanner";
import {
  useAccount,
  useCloudSyncEvents,
  useSettings,
  useSyncNotices,
  useVaultEvents,
  useVaultStatus,
} from "@/ipc/hooks";
import * as ipc from "@/ipc/commands";
import { errorMessage } from "@/ipc/types";
import { EmptyState } from "@/components/EmptyState";
import { LockScreen } from "./LockScreen";
import { WelcomeScreen } from "@/welcome/WelcomeScreen";
import { RecoveryPrompt } from "@/account/SignIn";
import {
  goToSettings,
  isHomeTab,
  isNewTab,
  isSerialTab,
  isSftpTab,
  useNav,
  type Section,
} from "./navigation";
import { NewTabPage } from "./NewTabPage";
import { SerialPage } from "@/hosts/SerialPage";
import { startCommands } from "./commands";
import { applyShortcutOverrides } from "./shortcuts";
import { CommandPalette } from "./CommandPalette";
import { startDeepLinks } from "./deepLinks";
import { startNotifications } from "./notifications";
import { startTray } from "./tray";
import { tr } from "@/i18n";
import { IS_MAC } from "@/lib/platform";
import { sizes } from "@/theme/theme";
import { usePermsSync } from "@/team/perms";

let windowRevealed = false;
function revealMainWindow() {
  if (!IS_MAC || windowRevealed) return;
  windowRevealed = true;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const win = getCurrentWindow();
      void win
        .show()
        .then(() => win.setFocus())
        .catch(() => undefined);
    });
  });
}

const SIDEBAR_WIDTH_KEY = "termoso.sidebarWidth";
const SIDEBAR_MIN = 132;
const SIDEBAR_MAX = 260;

function readSidebarWidth(): number {
  try {
    const raw = window.localStorage.getItem(SIDEBAR_WIDTH_KEY);
    if (raw) {
      const n = Number(raw);
      if (Number.isFinite(n)) return Math.min(SIDEBAR_MAX, Math.max(SIDEBAR_MIN, Math.round(n)));
    }
  } catch {
    // ignore storage errors
  }
  return sizes.sidebar;
}

/** Report user input to Rust for the inactivity timer, at most once per interval. */
const ACTIVITY_INTERVAL_MS = 15_000;

function useActivityReporter(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let last = 0;
    const report = () => {
      const now = Date.now();
      if (now - last < ACTIVITY_INTERVAL_MS) return;
      last = now;
      void ipc.vaultActivity().catch(() => undefined);
    };
    const events = ["keydown", "pointerdown", "wheel"] as const;
    for (const ev of events) window.addEventListener(ev, report, { capture: true, passive: true });
    return () => {
      for (const ev of events) window.removeEventListener(ev, report, { capture: true });
    };
  }, [enabled]);
}

/**
 * Lock gate: the whole shell (queries, event listeners, terminals) lives only
 * while the vault is open, so a lock tears everything down and an unlock
 * starts from a clean slate.
 */
export function AppShell() {
  usePermsSync();
  const status = useVaultStatus();
  useVaultEvents();
  // Outside the lock gate: a hidden window must stay reachable while locked.
  useEffect(startTray, []);
  useEffect(() => {
    let active = true;
    const un = ipc.onVaultEvent((e) => {
      if (!active || e.type !== "locked") return;
      dropAllTabs();
      dropAllSftp();
    });
    return () => {
      active = false;
      void un.then((f) => f());
    };
  }, []);
  useActivityReporter(status.data?.passwordProtected === true && !status.data.locked);
  useEffect(() => {
    if (!IS_MAC || windowRevealed) return;
    const timer = window.setTimeout(revealMainWindow, 600);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!status.isPending && (status.error || status.data?.locked)) {
      revealMainWindow();
    }
  }, [status.isPending, status.error, status.data?.locked]);

  if (status.isPending) return <Box sx={{ height: "100%", bgcolor: "surface.lowest" }} />;
  if (status.error)
    return <EmptyState title={tr("Vault unavailable")} description={errorMessage(status.error)} />;
  if (status.data.locked) return <LockScreen />;
  return <UnlockedShell />;
}

function UnlockedShell() {
  const section = useNav((s) => s.section);
  const queryClient = useQueryClient();
  const tabs = useTerminal((s) => s.tabs);
  const activeTabId = useTerminal((s) => s.activeTabId);
  const home = isHomeTab(activeTabId);
  const sftp = isSftpTab(activeTabId);
  const newTab = isNewTab(activeTabId);
  const serial = isSerialTab(activeTabId);
  const account = useAccount();
  const settings = useSettings();
  const [sidebarWidth, setSidebarWidth] = useState<number>(readSidebarWidth);
  const [resizingSidebar, setResizingSidebar] = useState(false);
  const [visitedSections, setVisitedSections] = useState<Section[]>(() => [section]);
  useEffect(() => {
    if (!home) return;
    setVisitedSections((prev) => (prev.includes(section) ? prev : [...prev, section]));
  }, [home, section]);
  const mountedSections =
    home && !visitedSections.includes(section) ? [...visitedSections, section] : visitedSections;

  const [visitedSftp, setVisitedSftp] = useState(sftp);
  useEffect(() => {
    if (sftp) setVisitedSftp(true);
  }, [sftp]);
  const mountSftp = sftp || visitedSftp;

  const startSidebarResize = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      const startX = e.clientX;
      const startWidth = sidebarWidth;
      let latest = startWidth;
      setResizingSidebar(true);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";

      const onMove = (ev: PointerEvent) => {
        latest = Math.min(
          SIDEBAR_MAX,
          Math.max(SIDEBAR_MIN, Math.round(startWidth + (ev.clientX - startX))),
        );
        setSidebarWidth(latest);
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        setResizingSidebar(false);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
        try {
          window.localStorage.setItem(SIDEBAR_WIDTH_KEY, String(latest));
        } catch {
          // ignore storage errors
        }
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    },
    [sidebarWidth],
  );

  const resetSidebarWidth = useCallback(() => {
    setSidebarWidth(sizes.sidebar);
    try {
      window.localStorage.setItem(SIDEBAR_WIDTH_KEY, String(sizes.sidebar));
    } catch {
      // ignore storage errors
    }
  }, []);

  useSyncNotices();
  useCloudSyncEvents();
  useEffect(() => {
    startTerminalEvents(queryClient);
    startMultiplayerEvents();
    startWorkspaces();
    startSftpEvents(queryClient);
    startUpdateEvents();
    const stopCommands = startCommands();
    const stopLinks = startDeepLinks();
    const stopNotifications = startNotifications();
    return () => {
      stopCommands();
      stopLinks();
      stopNotifications();
    };
  }, [queryClient]);
  useEffect(() => {
    if (settings.data) applyShortcutOverrides(settings.data.shortcuts);
  }, [settings.data]);

  useEffect(() => {
    if (!account.isPending && !settings.isPending) {
      revealMainWindow();
    }
  }, [account.isPending, settings.isPending]);

  if (account.isPending || settings.isPending) {
    return <Box sx={{ height: "100%", bgcolor: "surface.lowest" }} />;
  }
  if (settings.data && account.data && !account.data.account && !settings.data.welcomeSeen) {
    return (
      <>
        <WelcomeScreen settings={settings.data} />
        <RecoveryPrompt />
      </>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        bgcolor: "background.default",
      }}
    >
      <TopBar />
      <Box sx={{ flex: 1, minHeight: 0, display: "flex", px: 1, pb: 1 }}>
        {(home || sftp) && (
          <>
            <Sidebar width={sidebarWidth} />
            <Box
              role="separator"
              aria-orientation="vertical"
              onPointerDown={startSidebarResize}
              onDoubleClick={resetSidebarWidth}
              sx={{
                width: 10,
                mx: "-1px",
                flexShrink: 0,
                cursor: "col-resize",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                userSelect: "none",
                touchAction: "none",
                "&::after": {
                  content: '""',
                  width: 2,
                  height: resizingSidebar ? "calc(100% - 28px)" : 32,
                  borderRadius: 999,
                  bgcolor: resizingSidebar ? "primary.main" : "transparent",
                  transition:
                    "background-color 180ms cubic-bezier(0.2, 0, 0, 1), height 180ms cubic-bezier(0.2, 0, 0, 1)",
                },
                "&:hover::after": {
                  bgcolor: resizingSidebar ? "primary.main" : "border.strong",
                  height: resizingSidebar ? "calc(100% - 28px)" : 52,
                },
              }}
            />
          </>
        )}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            bgcolor: "surface.base",
            borderRadius: "18px",
            border: 1,
            borderColor: "border.light",
            overflow: "hidden",
            position: "relative",
            contain: "layout paint",
          }}
        >
          {home && <UpdateBanner onOpenSettings={() => goToSettings("updates")} />}
          {home && <RestoreBanner />}
          {tabs.map((t) => (
            <Box
              key={t.id}
              sx={{
                flex: 1,
                minHeight: 0,
                display: t.id === activeTabId ? "flex" : "none",
                flexDirection: "column",
              }}
            >
              <TerminalWorkspace tabId={t.id} />
            </Box>
          ))}
          {mountSftp && (
            <Box
              sx={{
                flex: 1,
                minHeight: 0,
                display: sftp ? "flex" : "none",
                flexDirection: "column",
              }}
            >
              <SftpPage />
            </Box>
          )}
          {newTab && <NewTabPage />}
          {serial && <SerialPage />}
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              display: home ? "flex" : "none",
              flexDirection: "column",
            }}
          >
            {mountedSections.includes("hosts") && (
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  display: section === "hosts" ? "flex" : "none",
                  flexDirection: "column",
                }}
              >
                <HostsPage />
              </Box>
            )}
            {mountedSections.includes("forwarding") && (
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  display: section === "forwarding" ? "flex" : "none",
                  flexDirection: "column",
                }}
              >
                <ForwardingPage />
              </Box>
            )}
            {mountedSections.includes("snippets") && (
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  display: section === "snippets" ? "flex" : "none",
                  flexDirection: "column",
                }}
              >
                <SnippetsPage />
              </Box>
            )}
            {mountedSections.includes("keychain") && (
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  display: section === "keychain" ? "flex" : "none",
                  flexDirection: "column",
                }}
              >
                <KeychainPage />
              </Box>
            )}
            {mountedSections.includes("knownHosts") && (
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  display: section === "knownHosts" ? "flex" : "none",
                  flexDirection: "column",
                }}
              >
                <KnownHostsPage />
              </Box>
            )}
            {mountedSections.includes("logs") && (
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  display: section === "logs" ? "flex" : "none",
                  flexDirection: "column",
                }}
              >
                <LogsPage />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
      <TerminalOverlays />
      <PaneLayer />
      <DockPreviewLayer />
      <CommandPalette />
      <SettingsDialog />
      <PromptHost />
      <RecoveryPrompt />
    </Box>
  );
}
