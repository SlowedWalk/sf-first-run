import assert from "node:assert/strict";
import { test } from "node:test";
import { open } from "./open.mjs";

test("typing changes the open document", async (t) => {
  const page = await open(t);
  const editor = page.getByLabel("Document", { exact: true });
  await editor.pressSequentially("# Notes");
  assert.equal(await editor.inputValue(), "# Notes");
  assert.deepEqual(await page.getByRole("tab").allTextContents(), [
    "Untitled 1",
  ]);
});
