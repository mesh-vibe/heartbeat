import { execFile } from "node:child_process";

/**
 * Fire-and-forget event emission via the `eventlog` CLI.
 * Never throws — failures are silently ignored so event emission
 * cannot break heartbeat operation.
 */
export function emitEvent(event: string, data: Record<string, unknown> = {}, traceId?: string): void {
  try {
    const args = ["emit", event, "--source", "heartbeat", "--data", JSON.stringify(data)];
    if (traceId) {
      args.push("--trace-id", traceId);
    }
    execFile(
      "eventlog",
      args,
      { timeout: 5_000 },
      () => {
        // Intentionally ignored — fire and forget
      }
    );
  } catch {
    // Never let event emission break heartbeat
  }
}
