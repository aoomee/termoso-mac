import { QueryClient } from "@tanstack/react-query";
import { expect, test } from "vitest";
import { applySyncNotice, keys } from "./hooks";
import type { AccountStatus, SyncStatus } from "./types";

const idle: SyncStatus = {
  state: "idle",
  realtime: false,
  lastSyncAt: null,
  lastError: null,
  pushed: 0,
  pulled: 0,
  conflicts: 0,
};

test("progress before the account snapshot does not create a partial account", () => {
  const qc = new QueryClient();
  applySyncNotice(qc, { kind: "status", status: idle });
  expect(qc.getQueryData(keys.account)).toBeUndefined();
});

test("progress updates the footer without invalidating teams or devices", () => {
  const qc = new QueryClient();
  const account: AccountStatus = {
    account: null,
    pending: null,
    vaults: [],
    localCredentials: 2,
    sync: idle,
  };
  qc.setQueryData(keys.account, account);
  qc.setQueryData(keys.teams, []);
  qc.setQueryData(keys.devices, []);
  const status = { ...idle, pushed: 12 };
  applySyncNotice(qc, { kind: "status", status });
  expect(qc.getQueryData(keys.account)).toEqual({ ...account, sync: status });
  for (const key of [keys.account, keys.teams, keys.devices]) {
    expect(qc.getQueryState(key)?.isInvalidated).toBe(false);
  }
  applySyncNotice(qc, { kind: "signedOut" });
  for (const key of [keys.account, keys.teams, keys.devices]) {
    expect(qc.getQueryState(key)?.isInvalidated).toBe(true);
  }
});
