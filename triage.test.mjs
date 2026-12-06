import assert from "node:assert/strict";
import { test } from "node:test";

test("пустой черновик отправляется на ручной разбор", async () => {
  const response = await fetch("http://127.0.0.1:3000/api/triage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: "[empty-draft]" }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "manual_review",
    topic: null,
    draft: null,
  });
});
