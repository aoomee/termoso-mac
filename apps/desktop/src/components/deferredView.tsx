import { useEffect, useState, type ComponentType } from "react";
import { Button } from "@mui/material";
import { tr } from "@/i18n";

// Local chunks usually resolve in a few milliseconds. Commit the loaded view
// immediately instead of waiting for a Suspense fallback's minimum duration.
export function deferredView<P extends object>(load: () => Promise<ComponentType<P>>) {
  let cached: ComponentType<P> | undefined;
  return function DeferredView(props: P) {
    const [View, setView] = useState(() => cached);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
      if (View || failed) return;
      let active = true;
      void load().then(
        (component) => {
          cached = component;
          if (active) setView(() => component);
        },
        () => {
          if (active) setFailed(true);
        },
      );
      return () => {
        active = false;
      };
    }, [View, failed]);

    if (failed) return <Button onClick={() => setFailed(false)}>{tr("Retry")}</Button>;
    return View ? <View {...props} /> : null;
  };
}
