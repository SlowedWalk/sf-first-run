import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { chromium } from "playwright-core";

const types = { html: "text/html", js: "text/javascript" };

/** Serves the editor on this machine only and opens it in Chromium. */
export async function open(t) {
  const server = createServer(async ({ url }, response) => {
    const path = url === "/" ? "index.html" : url.slice(1);
    const body = await readFile(path).catch(() => null);
    response.statusCode = body ? 200 : 404;
    response.setHeader("content-type", types[path.split(".").at(-1)] ?? "");
    response.end(body);
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  t.after(() => server.close());
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    chromiumSandbox: true,
  });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 720, height: 300 } });
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  return page;
}
