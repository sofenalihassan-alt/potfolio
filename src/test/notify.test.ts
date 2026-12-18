import { afterEach, expect, it, vi } from "vitest";
import { notifyOwner } from "../lib/notify.server";
const data = {
  name: "Example",
  email: "visitor@example.com",
  subject: "Test\nrequest",
  message: "A sample enquiry.",
};
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
it("sends plain text to the owner with the visitor as reply address", async () => {
  vi.stubEnv("RESEND_API_KEY", "test");
  const post = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", post);
  expect(await notifyOwner(data)).toBe("accepted");
  expect(JSON.parse(post.mock.calls[0]![1].body)).toMatchObject({
    to: ["spark@skillserve.store"],
    reply_to: data.email,
    subject: "Portfolio enquiry — Test request",
    text: expect.stringContaining(data.message),
  });
});
it("skips notification without credentials", async () => {
  vi.stubEnv("RESEND_API_KEY", "");
  expect(await notifyOwner(data)).toBe("disabled");
});
it("contains provider and network failures after storage", async () => {
  vi.stubEnv("RESEND_API_KEY", "test");
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValueOnce({ ok: false, status: 403 }).mockRejectedValueOnce(new Error()),
  );
  expect(await notifyOwner(data)).toBe("failed");
  expect(await notifyOwner(data)).toBe("failed");
});
