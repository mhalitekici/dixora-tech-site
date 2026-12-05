import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { launch } from "chrome-launcher";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";

const origin = new URL(process.argv[2] ?? "http://localhost:3000");
if (!["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname)) {
  throw new Error("Run Lighthouse against the local production server.");
}

const destination = resolve("docs/evidence/lighthouse");
await mkdir(destination, { recursive: true });

const chrome = await launch({
  chromeFlags: ["--headless", "--no-first-run", "--disable-extensions"],
});
const summary = [];

try {
  for (const [mode, formFactor] of [
    ["mobile", "mobile"],
    ["desktop", "desktop"],
  ]) {
    for (const [name, path] of [
      ["home", "/"],
      ["pos", "/urunler/pos"],
      ["wifi", "/urunler/wifi"],
    ]) {
      const results = await lighthouse(
        new URL(path, origin).href,
        {
          port: chrome.port,
          output: ["html"],
          logLevel: "error",
          onlyCategories: [
            "performance",
            "accessibility",
            "best-practices",
            "seo",
          ],
        },
        formFactor === "desktop" ? desktopConfig : undefined,
      );
      if (!results?.lhr) throw new Error(`No Lighthouse results for ${path}`);
      const { lhr, report } = results;
      const reportName = `${mode}-${name}.html`;
      await writeFile(
        resolve(destination, reportName),
        Array.isArray(report) ? report[0] : report,
      );
      const metrics = lhr.audits;
      const audit = {
        path,
        mode,
        report: reportName,
        version: lhr.lighthouseVersion,
        date: lhr.fetchTime,
        scores: Object.fromEntries(
          Object.entries(lhr.categories).map(([id, { score }]) => [
            id,
            Math.round(100 * score),
          ]),
        ),
        lcpMs: Math.round(metrics["largest-contentful-paint"].numericValue),
        cls: metrics["cumulative-layout-shift"].numericValue,
        tbtMs: Math.round(metrics["total-blocking-time"].numericValue),
        scriptTransferBytes: metrics["resource-summary"]?.details?.items?.find(
          (item) => item.resourceType === "script",
        )?.transferSize,
      };
      summary.push(audit);
      console.log(audit);
      await writeFile(
        resolve(destination, "summary.json"),
        JSON.stringify(summary, null, 2),
      );
    }
  }
} finally {
  try {
    await chrome.kill();
  } catch (error) {
    if (process.platform !== "win32" || error.code !== "EPERM") throw error;
    console.warn(
      "Chrome finished the audit. Windows delayed cleanup of its temporary profile.",
    );
  }
}
