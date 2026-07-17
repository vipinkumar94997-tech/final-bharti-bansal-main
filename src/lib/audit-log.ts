import { dataClient } from "@/lib/browser-data";

export type AuditAction =
  | "create" | "update" | "delete"
  | "publish" | "unpublish"
  | "login" | "logout"
  | "export" | "import"
  | "status_change";

interface LogParams {
  action: AuditAction | string;
  entity_type: string;
  entity_id?: string | null;
  details?: Record<string, unknown> | null;
}

/**
 * Best-effort audit log writer. Never throws — failures are silently swallowed
 * so that admin actions don't break if the log write fails.
 */
export async function logAudit({ action, entity_type, entity_id, details }: LogParams) {
  try {
    const { data: { user } } = await dataClient.auth.getUser();
    if (!user) return;
    // audit_logs table (typed via any until types regenerate)
    await (dataClient as any).from("audit_logs").insert({
      actor_id: user.id,
      actor_email: user.email ?? null,
      action,
      entity_type,
      entity_id: entity_id ? String(entity_id) : null,
      details: details ?? null,
    });
  } catch {
    /* no-op */
  }
}
