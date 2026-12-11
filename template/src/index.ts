import { DurableObject } from "cloudflare:workers";

export class IrisChannel extends DurableObject {
  // First use creates the SQLite table, which proves the SQLite-backed class was provisioned.
  count(): number {
    const sql = this.ctx.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS hits (n INTEGER)");
    sql.exec("INSERT INTO hits VALUES (1)");
    return sql.exec("SELECT COUNT(*) AS c FROM hits").one().c as number;
  }
}

export class IrisWorkspace extends DurableObject {
  count(): number {
    const sql = this.ctx.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS hits (n INTEGER)");
    sql.exec("INSERT INTO hits VALUES (1)");
    return sql.exec("SELECT COUNT(*) AS c FROM hits").one().c as number;
  }
}

export default {
  async fetch(request: Request, env: Record<string, any>): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/do") {
      // Touch both Durable Objects so a click-test can confirm the migrations applied.
      const a = await env.CHANNEL.get(env.CHANNEL.idFromName("x")).count();
      const b = await env.WORKSPACE.get(env.WORKSPACE.idFromName("x")).count();
      return Response.json({ channel: a, workspace: b });
    }
    // Names only, never values.
    return new Response(`ok\nbindings: ${Object.keys(env).sort().join(", ")}\n`);
  },
};
