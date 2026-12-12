import { describe, expect, it } from "vitest";
import { createRateLimiter } from "@/lib/security/rateLimit";
import { clientKey, isSameOrigin } from "@/lib/security/request";
import { buildNotification, escapeHtml } from "@/lib/email/notify";
import { resolveTheme, themeInitScript } from "@/lib/utilities/theme";

describe("rate limiter", () => {
  it("allows up to the limit then blocks until the window resets", () => {
    const rl = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(rl.check("a", 0).ok).toBe(true);
    expect(rl.check("a", 10).ok).toBe(true);
    const blocked = rl.check("a", 20);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSec).toBe(1);
    expect(rl.check("b", 20).ok).toBe(true);
    expect(rl.check("a", 1001).ok).toBe(true);
  });
});

describe("request checks", () => {
  it("accepts same-origin and rejects cross-origin requests", () => {
    expect(isSameOrigin(new Headers({ origin: "http://localhost:3000", host: "localhost:3000" }), "http://localhost:3000/api/contact")).toBe(true);
    expect(isSameOrigin(new Headers({ origin: "https://evil.example", host: "localhost:3000" }), "http://localhost:3000/api/contact")).toBe(false);
    expect(isSameOrigin(new Headers({ "sec-fetch-site": "cross-site" }), "http://localhost:3000/api/contact")).toBe(false);
  });
  it("hashes client addresses", () => {
    const k = clientKey(new Headers({ "x-forwarded-for": "203.0.113.9, 10.0.0.1" }));
    expect(k).toMatch(/^[a-f0-9]{32}$/);
    expect(k).not.toContain("203");
  });
});

describe("email notification", () => {
  it("escapes all user content and strips header injection", () => {
    expect(escapeHtml(`<script>"x"&'y'</script>`)).toBe("&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;");
    const n = buildNotification(
      { kind: "contact", data: { name: "Eve\r\nBcc: x@y.z", email: "e@x.org", organisation: "", country: "GH", category: "Other", subject: "<b>hi</b>", message: "<img src=x onerror=alert(1)>", consent: true, website: "", startedAt: 1 } },
      "abc",
    );
    expect(n.subject).not.toMatch(/[\r\n]/);
    expect(n.html).not.toContain("<img");
    expect(n.html).not.toContain("<b>hi");
    expect(n.html).not.toContain("startedAt");
  });
});

describe("theme", () => {
  it("resolves system preference", () => {
    expect(resolveTheme("system", true)).toBe("dark");
    expect(resolveTheme("system", false)).toBe("light");
    expect(resolveTheme("light", true)).toBe("light");
  });
  it("init script is self-contained", () => {
    expect(themeInitScript).toContain("mf-corporate-theme");
    expect(themeInitScript).not.toMatch(/import|require/);
  });
});
