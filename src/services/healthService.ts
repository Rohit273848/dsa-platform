import { api } from "./api";

export type BackendStatus = "connecting" | "waking" | "connected" | "failed";

type HealthResponse = {
  success: boolean;
  status: "ready" | "starting";
  timestamp: string;
};

type StatusListener = (status: BackendStatus) => void;

const BACKOFF_DELAYS_MS = [2000, 4000, 8000, 10000];
const MAX_WAIT_MS = 90_000;
const MAX_ATTEMPTS = 5; // 1 initial request + 4 retries

let currentStatus: BackendStatus = "connecting";
let inFlightWakeUp: Promise<boolean> | null = null;
const listeners = new Set<StatusListener>();

function setStatus(next: BackendStatus) {
  if (currentStatus === next) return;
  currentStatus = next;
  listeners.forEach((listener) => listener(next));
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function getBackendStatus(): BackendStatus {
  return currentStatus;
}

export function subscribeBackendStatus(listener: StatusListener): () => void {
  listeners.add(listener);
  listener(currentStatus);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Automatically wakes the backend and retries with exponential backoff
 * (2s, 4s, 8s, 10s), capped at 5 attempts or 90 seconds (whichever comes first).
 * Deduplicates simultaneous calls so React StrictMode or repeated triggers
 * never send parallel health-check requests.
 */
export function wakeUpBackend(): Promise<boolean> {
  if (inFlightWakeUp) {
    return inFlightWakeUp;
  }

  inFlightWakeUp = (async () => {
    const startedAt = Date.now();
    let attempt = 0;

    setStatus("connecting");

    while (attempt < MAX_ATTEMPTS) {
      attempt += 1;

      try {
        const { status: httpStatus, data } = await api.get<HealthResponse>("/health", {
          timeout: 8000,
        });
        if (httpStatus === 200 && data?.success === true && data?.status === "ready") {
          setStatus("connected");
          return true;
        }
      } catch {
        // Network error, timeout, or temporary 5xx while Render wakes up -> retry with backoff
      }

      const elapsed = Date.now() - startedAt;
      if (attempt >= MAX_ATTEMPTS || elapsed >= MAX_WAIT_MS) {
        setStatus("failed");
        return false;
      }

      setStatus("waking");

      const baseDelay =
        BACKOFF_DELAYS_MS[Math.min(attempt - 1, BACKOFF_DELAYS_MS.length - 1)];
      const waitMs = Math.min(baseDelay, MAX_WAIT_MS - elapsed);

      await sleep(waitMs);
    }

    setStatus("failed");
    return false;
  })().finally(() => {
    inFlightWakeUp = null;
  });

  return inFlightWakeUp;
}
