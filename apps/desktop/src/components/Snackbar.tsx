import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Alert, Button, IconButton, Snackbar, type AlertColor } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { tr } from "@/i18n";

/** A button on the notice, e.g. "Save host"; clicking it dismisses the notice. */
export interface ToastAction {
  label: string;
  onClick: () => void;
}

interface Toast {
  message: string;
  severity: AlertColor;
  action?: ToastAction;
}

interface SnackbarApi {
  notify: (message: string, severity?: AlertColor, action?: ToastAction) => void;
  error: (message: string) => void;
}

const Ctx = createContext<SnackbarApi | null>(null);

let mounted: ((message: string, severity: AlertColor, action?: ToastAction) => void) | null = null;

/** Show a toast from outside React (commands, event handlers). */
export function toast(message: string, severity: AlertColor = "success") {
  mounted?.(message, severity);
}

const severityIconColor: Record<AlertColor, string> = {
  success: "success.main",
  info: "primary.main",
  warning: "warning.main",
  error: "error.main",
};

export function SnackbarProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Toast | null>(null);
  const notify = useCallback(
    (message: string, severity: AlertColor = "success", action?: ToastAction) => {
      setCurrent({ message, severity, action });
      setOpen(true);
    },
    [],
  );
  useEffect(() => {
    mounted = notify;
    return () => {
      mounted = null;
    };
  }, [notify]);
  const api = useMemo<SnackbarApi>(() => ({ notify, error: (m) => notify(m, "error") }), [notify]);
  const severity = current?.severity ?? "info";
  const close = () => setOpen(false);
  return (
    <Ctx.Provider value={api}>
      {children}
      <Snackbar
        open={open && current !== null}
        autoHideDuration={current?.action ? 9000 : 3800}
        onClose={close}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={{ bottom: { xs: 20, sm: 24 } }}
      >
        <Alert
          variant="standard"
          severity={severity}
          action={
            <>
              {current?.action && (
                <Button
                  size="small"
                  variant="tonal"
                  onClick={() => {
                    current.action?.onClick();
                    close();
                  }}
                  sx={{ height: 26, minHeight: 26, px: 1.25, fontSize: "0.78rem" }}
                >
                  {current.action.label}
                </Button>
              )}
              <IconButton
                size="small"
                aria-label={tr("Close")}
                onClick={close}
                sx={{
                  width: 24,
                  height: 24,
                  color: "text.secondary",
                  "&:hover": { bgcolor: "action.hover", color: "text.primary" },
                }}
              >
                <CloseRoundedIcon sx={{ fontSize: 15 }} />
              </IconButton>
            </>
          }
          sx={(t) => ({
            width: "fit-content",
            minWidth: 0,
            maxWidth: "min(480px, calc(100vw - 32px))",
            minHeight: 40,
            borderRadius: "999px",
            px: 1.75,
            py: 0.75,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            backgroundColor:
              t.palette.mode === "dark"
                ? "rgba(28, 33, 46, 0.94) !important"
                : "rgba(255, 255, 255, 0.96) !important",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            color: "text.primary",
            border: 1,
            borderColor: t.palette.mode === "dark" ? "border.basic" : "border.light",
            boxShadow:
              t.palette.mode === "dark"
                ? "0 12px 34px rgba(0, 0, 0, 0.48)"
                : "0 10px 30px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.05)",
            "& .MuiAlert-icon": {
              m: 0,
              p: 0,
              fontSize: 18,
              color: severityIconColor[severity],
              display: "flex",
              alignItems: "center",
            },
            "& .MuiAlert-message": {
              p: 0,
              textAlign: "center",
              fontSize: "0.84rem",
              fontWeight: 500,
              lineHeight: 1.4,
            },
            "& .MuiAlert-action": {
              m: 0,
              p: 0,
              pl: 0.5,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            },
          })}
        >
          {current?.message}
        </Alert>
      </Snackbar>
    </Ctx.Provider>
  );
}

export function useSnackbar(): SnackbarApi {
  const api = useContext(Ctx);
  if (!api) throw new Error(tr("SnackbarProvider missing"));
  return api;
}
