import assert from "node:assert/strict";
const origin = process.env.BETTER_AUTH_URL;
if (!origin.startsWith("http://localhost:")) throw Error("Run on localhost");
for (const [i, status] of [403, 400, 200, 400, 400, 400, 429].entries()) {
  const res = await fetch(origin + "/api/contact", {
    method: "POST",
    headers: { origin: i ? origin : "https://example.org" },
    body: JSON.stringify(
      i === 2
        ? {
            name: "Local test",
            email: "test@example.org",
            message: "Contact test message",
          }
        : {},
    ),
  });
  assert.equal(res.status, status);
}
for (const path of [
  "/",
  "/projects/task-manager",
  "/projects/mini-store",
  "/projects/blog-cms",
  "/Harsh-Netawat.pdf",
])
  assert((await fetch(origin + path)).ok);
console.log(
  "Contact validation, storage, limits, case studies and resume passed",
);
