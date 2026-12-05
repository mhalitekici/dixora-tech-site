import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { articles } from "../src/content/articles";

const routes = [
  "/",
  "/urunler",
  "/urunler/pos",
  "/urunler/wifi",
  "/cozumler",
  "/cozumler/restoranlar",
  "/cozumler/kafeler",
  "/cozumler/oteller",
  "/cozumler/isletmeler",
  "/hakkimizda",
  "/iletisim",
  "/blog",
  ...articles.map(({ slug }) => `/blog/${slug}`),
  "/cerez-politikasi",
  "/gizlilik-politikasi",
  "/kvkk-aydinlatma-metni",
];

test("keyboard menus, product links, and detail interactions", async ({
  page,
}) => {
  const browserErrors: string[] = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "İçeriğe geç" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const posScene = page.getByRole("radio", { name: "Dixora POS", exact: true });
  const wifiScene = page.getByRole("radio", {
    name: "Dixora WiFi",
    exact: true,
  });
  await expect(posScene).toBeChecked();
  await posScene.focus();
  await page.keyboard.press("ArrowRight");
  await expect(wifiScene).toBeChecked();
  await expect(page.locator(".scene-panel-wifi")).toBeVisible();
  await expect(page.locator(".scene-panel-pos")).toBeHidden();
  const products = page.getByRole("button", { name: "Ürünler alt menüsü" });
  await products.focus();
  await page.keyboard.press("Enter");
  await expect(products).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#product-links")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#product-links")).toBeHidden();
  await expect(products).toBeFocused();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('label[for="scene-pos"]').click();
  await expect(posScene).toBeChecked();
  await expect(page.locator(".scene-panel-pos")).toBeVisible();
  await page.getByRole("button", { name: "Menüyü aç" }).click();
  await products.click();
  await page
    .locator("#product-links")
    .getByRole("link", { name: /Dixora WiFi/ })
    .click();
  await expect(page).toHaveURL(/\/urunler\/wifi$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Dixora WiFi",
  );
  await expect(page.getByRole("button", { name: "Menüyü aç" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );

  await page.locator("#wifi-akis").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Kayıt arşivi" }).click();
  await expect(
    page.getByRole("table", { name: "Tamamı örnek erişim kayıtları" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Giriş ekranı" }).click();
  await expect(
    page.getByRole("heading", { name: "Misafir interneti", exact: true }),
  ).toBeVisible();
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#akis, #wifi-akis")).toHaveCount(0);
  await page.getByRole("link", { name: "Dixora WiFi’yi inceleyin" }).click();
  await expect(page).toHaveURL(/\/urunler\/wifi$/);
  await page.getByRole("link", { name: "Mevzuat rehberini okuyun" }).click();
  await expect(page).toHaveURL(/\/blog\/5651-erisim-kayitlari$/);
  await page.goto("/hakkimizda", { waitUntil: "domcontentloaded" });
  await page.locator("#fiyatlandirma").scrollIntoViewIfNeeded();
  await page.getByText("Dixora POS nedir?", { exact: true }).click();
  await expect(page.getByText(/Restoran ve kafelerin masa/)).toBeVisible();
  expect(browserErrors).toEqual([]);
});

test("all routes, internal links, metadata and staging protection", async ({
  page,
  request,
  baseURL,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium",
    "Route catalog checked once.",
  );
  const titles = new Set<string>();
  const dynamicLinks = new Set<string>();
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    const title = await page.title();
    expect(titles.has(title), title).toBe(false);
    titles.add(title);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("link[rel=icon]")).toHaveAttribute(
      "href",
      "/brand/dixora-tab.png",
    );
    const canonical = await page
      .locator("link[rel=canonical]")
      .getAttribute("href");
    expect(new URL(canonical!).href).toBe(`https://dixoratech.com${route}`);
    const structured = await page
      .locator("script[type='application/ld+json']")
      .allTextContents();
    expect(structured.length, route).toBeGreaterThan(0);
    for (const item of structured)
      expect(JSON.parse(item)["@context"]).toBe("https://schema.org");
    const links = await page
      .locator("a[href]")
      .evaluateAll((anchors) =>
        anchors.map((a) => (a as HTMLAnchorElement).href),
      );
    for (const href of links)
      if (baseURL && href.startsWith(baseURL)) dynamicLinks.add(href);
  }
  for (const href of dynamicLinks) {
    const url = new URL(href);
    expect(routes, href).toContain(url.pathname);
    if (url.hash) {
      await page.goto(url.href);
      await expect(page.locator(url.hash)).toHaveCount(1);
    }
  }

  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const route of routes)
    expect(sitemap).toContain(`https://dixoratech.com${route}</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /api/",
  );
  expect((await request.get("/manifest.webmanifest")).ok()).toBe(true);
  expect((await request.get("/images/dixora-social.webp")).ok()).toBe(true);
  expect((await request.get("/bulunmayan")).status()).toBe(404);
  expect((await request.get("/urunler/bulunmayan")).status()).toBe(404);
});

test("layout at seven widths with working images and reduced motion", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium",
    "Viewport matrix checked once.",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.locator("html").evaluate((root) => root.scrollWidth),
      `${width}px`,
    ).toBeLessThanOrEqual(width);
    await expect(page.locator(".scene-panel-pos img")).toHaveJSProperty(
      "complete",
      true,
    );
    expect(
      await page
        .locator(".scene-panel-pos img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    ).toBeGreaterThan(0);
    expect(
      await page
        .locator(".scene-panel-pos")
        .evaluate((panel) => getComputedStyle(panel).animationName),
    ).toBe("none");
    expect(
      await page
        .locator("html")
        .evaluate((html) => getComputedStyle(html).scrollBehavior),
    ).toBe("auto");
  }
  await page.goto("/urunler/pos");
  await page.getByRole("button", { name: /Mutfak operasyonu/ }).click();
  await expect(
    page.getByRole("heading", { name: "Mutfak fişi" }),
  ).toBeVisible();
  await page.setViewportSize({ width: 320, height: 900 });
  for (const route of [
    "/urunler/pos",
    "/urunler/wifi",
    "/cozumler/isletmeler",
    "/iletisim?urun=pos",
    "/blog",
  ]) {
    await page.goto(route);
    expect(
      await page.locator("html").evaluate((root) => root.scrollWidth),
      route,
    ).toBeLessThanOrEqual(320);
  }
});

test("scroll changes the POS workflow", async ({ page }, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium",
    "Scroll-driven state checked once.",
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/urunler/pos");
  await page
    .locator("[data-step='3']")
    .evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  await expect(
    page.getByRole("button", { name: /Ödeme süreci/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("heading", { name: "Kasa işlemi" }),
  ).toBeVisible();
});

test("main pages pass axe WCAG A and AA rules", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "axe checked once.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of [
    "/",
    "/urunler/pos",
    "/urunler/wifi",
    "/cozumler/isletmeler",
    "/iletisim?urun=pos",
    "/blog",
    "/hakkimizda",
    "/blog/restoranlarda-qr-menu-ve-fiyat-listesi",
    "/kvkk-aydinlatma-metni",
  ]) {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map((node) => node.target),
      })),
      path,
    ).toEqual([]);
  }
});

test("form validates, retains errors, and stores a sample submission", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium",
    "Local lead storage checked once.",
  );
  const name = `Örnek ${randomUUID()}`;
  await page.goto("/urunler/pos");
  await page.getByRole("link", { name: "Demo talep edin" }).first().click();
  await expect(page.getByLabel("İlgilenilen ürün")).toHaveValue("pos");
  const send = page.getByRole("button", { name: "Talebi gönder" });
  await send.click();
  await expect(page.getByText("Adınızı ve soyadınızı girin.")).toBeVisible();
  await expect(page.getByLabel(/^Ad soyad/)).toBeFocused();
  await page.getByLabel(/^Ad soyad/).fill(name);
  await page.getByLabel(/^İşletme adı/).fill("Örnek restoran");
  await page.getByLabel(/^E-posta/).fill("ornek@example.com");
  await page.getByLabel(/^İşletme türü/).selectOption("restaurant");
  await page
    .getByLabel(/^Mesaj/)
    .fill("Örnek kontrol talebi. Bu kayıt test amaçlıdır.");
  await page.route(
    "**/api/iletisim",
    (route) => route.fulfill({ status: 503, json: { code: "delivery" } }),
    { times: 1 },
  );
  await send.click();
  await expect(page.locator(".form-feedback")).toContainText(
    "Talebiniz iletilemedi.",
  );
  await expect(page.getByLabel(/^Ad soyad/)).toHaveValue(name);
  await send.click();
  await expect(page.locator(".form-feedback")).toContainText(
    "Örnek talep yerel test dosyasına kaydedildi.",
  );
  const dir = resolve(".local/test-leads");
  const files = (await readdir(dir)).filter((file) => file.endsWith(".json"));
  const entries = await Promise.all(
    files.map(async (file) =>
      JSON.parse(await readFile(resolve(dir, file), "utf8")),
    ),
  );
  expect(
    entries.some((entry) => entry.name === name && entry.interest === "pos"),
  ).toBe(true);
  await page.goto("/iletisim?urun=wifi");
  await expect(page.getByLabel("İlgilenilen ürün")).toHaveValue("wifi");
});

test("lead API rejects cross-origin, wrong content type, bot field, and incomplete data", async ({
  request,
  baseURL,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Lead route checked once.");
  const url = "/api/iletisim";
  expect(
    (
      await request.post(url, {
        data: {},
        headers: { origin: "https://example.net" },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post(url, {
        data: "example",
        headers: { origin: baseURL! },
      })
    ).status(),
  ).toBe(415);
  expect(
    (
      await request.post(url, { data: {}, headers: { origin: baseURL! } })
    ).status(),
  ).toBe(422);
  expect(
    (
      await request.post(url, {
        data: {
          name: "Örnek Test",
          business: "Örnek Kafe",
          email: "example@example.com",
          phone: "",
          businessType: "cafe",
          interest: "wifi",
          message: "Örnek form denetimi.",
          website: "bot kontrolü",
          requestId: randomUUID(),
        },
        headers: { origin: baseURL! },
      })
    ).status(),
  ).toBe(422);
});

test("local intake uses an idempotent record and returns a rate limit", async ({
  request,
  baseURL,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Lead route checked once.");
  const requestId = randomUUID();
  const data = {
    name: "Örnek Test",
    business: "Örnek Kafe",
    email: "example@example.com",
    phone: "",
    businessType: "cafe",
    interest: "wifi",
    message: "Örnek hız sınırı testi.",
    website: "",
    requestId,
  };
  const post = () =>
    request.post("/api/iletisim", { data, headers: { origin: baseURL! } });
  expect((await post()).status()).toBe(201);
  expect((await post()).status()).toBe(201);
  const file = resolve(".local/test-leads", `${requestId}.json`);
  expect(JSON.parse(await readFile(file, "utf8")).email).toBe(data.email);
  let limited = false;
  for (let index = 0; index < 12; index++) {
    const response = await post();
    if (response.status() === 429) {
      expect(response.headers()["retry-after"]).toBe("600");
      limited = true;
      break;
    }
    expect(response.status()).toBe(201);
  }
  expect(limited).toBe(true);
});

test("headline and product navigation work without JavaScript", async ({
  browser,
  baseURL,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium",
    "Server-rendered fallback checked once.",
  );
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Servis ve misafir ağı için teknoloji.",
    );
    await page.locator('label[for="scene-wifi"]').click();
    await expect(
      page.getByRole("radio", { name: "Dixora WiFi", exact: true }),
    ).toBeChecked();
    await expect(page.locator(".scene-panel-wifi")).toBeVisible();
    await page.getByRole("link", { name: "Ürünleri keşfedin" }).click();
    await expect(page).toHaveURL(/#urun$/);
    await page.getByRole("link", { name: "Dixora POS’u inceleyin" }).click();
    await expect(page).toHaveURL(/\/urunler\/pos$/);
  } finally {
    await context.close();
  }
});

test("capture the major pages at concept and mobile sizes", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium" || !process.env.CAPTURE,
    "Optional evidence capture.",
  );
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const out = resolve("docs/evidence/screenshots");
  await mkdir(out, { recursive: true });
  for (const [label, width, height] of [
    ["desktop", 1536, 1024],
    ["mobile", 390, 844],
  ] as const) {
    await page.setViewportSize({ width, height });
    for (const [name, path] of [
      ["home", "/"],
      ["pos", "/urunler/pos"],
      ["wifi", "/urunler/wifi"],
      ["solutions", "/cozumler"],
      ["about", "/hakkimizda"],
      ["blog", "/blog"],
      ["contact", "/iletisim?urun=wifi"],
    ]) {
      await page.goto(path);
      await page.addStyleTag({
        content: ".section { content-visibility: visible !important; }",
      });
      await page.evaluate(() => document.fonts.ready);
      await page.locator("main img").evaluateAll((items) =>
        Promise.all(
          items.map((item) => {
            const img = item as HTMLImageElement;
            img.loading = "eager";
            return img.decode().catch(() => undefined);
          }),
        ),
      );
      if (name === "home")
        await page.screenshot({ path: resolve(out, `${label}-hero.png`) });
      await page.screenshot({
        path: resolve(out, `${label}-${name}.png`),
        fullPage: true,
      });
    }
  }
});
