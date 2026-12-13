// Test-only session plumbing for DSH 0.3.0, where SessionStore no longer owns
// the storage-backed create() helper. Uses the official array data, sessionData
// service, and store lifecycle so the plugin sees real SessionStore events.
import { ArraySessionData, SessionDataService } from "@deepseek-ai/dsh-session-data";
import { checkSessionLog } from "@deepseek-ai/dsh-session";

export class TestSessionData extends SessionDataService {
  async createData(header, options = {}) {
    // A reopened session is outside this smoke test's scope.
    return new ArraySessionData(checkSessionLog(header.id, header, options.seed ?? [], 0), this);
  }
  async open() { throw new Error("test sessionData does not reopen sessions"); }
}

export async function createTestSession(ctx, id, meta) {
  const data = await ctx.sessionData.create(id, meta);
  const session = ctx.sessions.prepare(data, { mode: "create" });
  ctx.sessions.enter(session);
  ctx.sessions.announce(session);
  return session;
}
