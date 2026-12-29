import assert from "node:assert/strict";
import { test } from "node:test";
import { open } from "./open.mjs";

test("Alt+N keeps the unsaved draft and focuses the new document", async (t) => {
  const page = await open(t);
  const editor = page.getByLabel("Document", { exact: true });
  await editor.pressSequentially("unsaved draft");

  await page.keyboard.press("Alt+KeyN");

  // Checked before any other interaction, so no tab click has moved focus yet.
  assert.equal(
    await page.evaluate(
      () => document.activeElement === document.querySelector("textarea"),
    ),
    true,
  );
  assert.equal(await editor.inputValue(), "");
  const tabs = page.getByRole("tab");
  assert.deepEqual(await tabs.allTextContents(), ["Untitled 1", "Untitled 2"]);
  assert.equal(await tabs.nth(0).getAttribute("aria-selected"), "false");
  assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");

  await tabs.nth(0).click();
  assert.equal(await editor.inputValue(), "unsaved draft");
});
