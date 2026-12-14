import { deferredView } from "@/components/deferredView";
import {
  memo,
  useCallback,
  useEffect,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Box } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { HostsPage } from "@/hosts/HostsPage";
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
  useAccountCard,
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
import { startCommands } from "./commands";
import { applyShortcutOverrides } from "./shortcuts";
import { CommandPalette } from "./CommandPalette";
import { startDeepLinks } from "./deepLinks";
import { startNotifications } from "./notifications";
import { startTray } from "./tray";
import { tr, useLanguage } from "@/i18n";
import { sizes } from "@/theme/theme";
import { usePermsSync } from "@/team/perms";
import { SnippetsPage } from "@/snippets/SnippetsPage";

const ForwardingPage = deferredView(() =>
  import("@/forwarding/ForwardingPage").then((m) => m.ForwardingPage),
);
const KeychainPage = deferredView(() =>
  import("@/keychain/KeychainPage").then((m) => m.KeychainPage),
);
const KnownHostsPage = deferredView(() =>
  import("@/knownhosts/KnownHostsPage").then((m) => m.KnownHostsPage),
);
const LogsPage = deferredView(() => import("@/logs/LogsPage").then((m) => m.LogsPage));
const SettingsDialog = deferredView(() =>
  import("@/settings/SettingsPage").then((m) => m.SettingsDialog),
);
const SftpPage = deferredView(() => import("@/sftp/SftpPage").then((m) => m.SftpPage));
const NewTabPage = deferredView(() => import("./NewTabPage").then((m) => m.NewTabPage));
const SerialPage = deferredView(() => import("@/hosts/SerialPage").then((m) => m.SerialPage));

const sections = {
  hosts: HostsPage,
  forwarding: ForwardingPage,
  snippets: SnippetsPage,
  keychain: KeychainPage,
  knownHosts: KnownHostsPage,
  logs: LogsPage,
} satisfies Record<Section, React.ComponentType>;
const sectionIds = Object.keys(sections) as Section[];

// Only the old and new slots subscribe to a change of visibility. Keep the
// page instance (forms, scroll position) and still propagate language changes.
const PageContent = memo(function PageContent({ Page }: { Page: React.ComponentType }) {
  useLanguage();
  return <Page />;
});

function PageSlot({ id }: { id: Section | "sftp" }) {
  const selected = useNav((s) => s.section === id);
  const visible =
    useTerminal((s) => (id === "sftp" ? isSftpTab(s.activeTabId) : isHomeTab(s.activeTabId))) &&
    (id === "sftp" || selected);
  const [visited, setVisited] = useState(visible);
  if (!visited && !visible) return null;
  if (!visited) setVisited(true);
  return (
    <Box
      sx={{ flex: 1, minHeight: 0, display: visible ? "flex" : "none", flexDirection: "column" }}
    >
      <PageContent Page={id === "sftp" ? SftpPage : sections[id]} />
    </Box>
  );
}

// Keep the Dialog mounted after first use so its close animation can finish.
function SettingsHost() {
  const open = useNav((s) => s.settingsOpen);
  const [visited, setVisited] = useState(open);
  if (!visited && !open) return null;
  if (!visited) setVisited(true);
  return <SettingsDialog />;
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

  if (status.isPending) return <Box sx={{ height: "100%", bgcolor: "surface.lowest" }} />;
  if (status.error)
    return <EmptyState title={tr("Vault unavailable")} description={errorMessage(status.error)} />;
  if (status.data.locked) return <LockScreen />;
  return <UnlockedShell />;
}

function UnlockedShell() {
  const queryClient = useQueryClient();
  const tabs = useTerminal((s) => s.tabs);
  const activeTabId = useTerminal((s) => s.activeTabId);
  const home = isHomeTab(activeTabId);
  const sftp = isSftpTab(activeTabId);
  const newTab = isNewTab(activeTabId);
  const serial = isSerialTab(activeTabId);
  const account = useAccountCard();
  const settings = useSettings();
  const [sidebarWidth, setSidebarWidth] = useState<number>(readSidebarWidth);
  const [resizingSidebar, setResizingSidebar] = useState(false);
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

  if (settings.isPending || (!settings.data?.welcomeSeen && account.isPending)) {
    return <Box sx={{ height: "100%", bgcolor: "surface.lowest" }} />;
  }
  if (settings.data && account.data === null && !settings.data.welcomeSeen) {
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
          <PageSlot id="sftp" />

          {newTab && <NewTabPage />}
          {serial && <SerialPage />}

          {sectionIds.map((id) => (
            <PageSlot key={id} id={id} />
          ))}
        </Box>
      </Box>
      <TerminalOverlays />
      <PaneLayer />
      <DockPreviewLayer />
      <CommandPalette />
      <SettingsHost />
      <PromptHost />
      <RecoveryPrompt />
    </Box>
  );
}
