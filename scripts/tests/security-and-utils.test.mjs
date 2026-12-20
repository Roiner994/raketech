import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import sanitizeHtml from "sanitize-html";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");

// Dynamically import TS helpers via Node 22 native type-stripping or check logic directly.
// Using Node 22 strip-types support for TS modules:
const adminAuthPath = path.join(root, "apps/admin/src/lib/adminAuth.ts");
const imageValidationPath = path.join(root, "apps/admin/src/lib/r2/imageValidation.ts");
const productImageUrlPath = path.join(root, "packages/ui/src/lib/productImageUrl.ts");

test("placeholder image fallback exists in storefront-physical public/images", () => {
  const placeholder = path.join(
    root,
    "apps/storefront-physical/public/images/placeholder.png"
  );
  assert.ok(fs.existsSync(placeholder), "placeholder.png must exist");
  const bytes = fs.readFileSync(placeholder);
  assert.equal(bytes[0], 0x89);
  assert.equal(bytes[1], 0x50);
  assert.equal(bytes[2], 0x4e);
  assert.equal(bytes[3], 0x47);
});

test("no hardcoded 1234567890 WhatsApp placeholder remains in storefront-physical or packages/ui", () => {
  const filesToCheck = [
    "apps/storefront-physical/src/app/page.tsx",
    "apps/storefront-physical/src/app/catalog/page.tsx",
    "apps/storefront-physical/src/app/product/[id]/page.tsx",
    "packages/ui/src/components/CartDrawer.tsx",
  ];
  for (const rel of filesToCheck) {
    const content = fs.readFileSync(path.join(root, rel), "utf8");
    assert.ok(!content.includes("1234567890"), `Found placeholder WhatsApp in ${rel}`);
  }
});

test("firestore.rules restricts writes to explicit admin list and denies unknown collections", () => {
  const rules = fs.readFileSync(path.join(root, "firestore.rules"), "utf8");
  assert.ok(rules.includes("match /products/{productId}"));
  assert.ok(rules.includes("match /storefrontSettings/{storefrontId}"));
  assert.ok(rules.includes("allow read, write: if false;"));
  assert.ok(!rules.includes("2026, 5, 31"), "Expired open dev rule must not exist");
});

test("storage.rules disables public Firebase Storage access", () => {
  const rules = fs.readFileSync(path.join(root, "storage.rules"), "utf8");
  assert.ok(rules.includes("allow read, write: if false;"));
  assert.ok(!rules.includes("allow read, write: if true;"));
});

test("adminAuth parses multiple emails and enforces allowlist", async () => {
  const mod = await import(adminAuthPath);
  const list = mod.parseAdminEmails(" Admiraketech@gmail.com , colaboradora@raketech.ve ");
  assert.deepEqual(list, ["admiraketech@gmail.com", "colaboradora@raketech.ve"]);
  assert.equal(mod.isAllowedAdminEmail("COLABORADORA@RAKETECH.VE", list), true);
  assert.equal(mod.isAllowedAdminEmail("intruso@evil.com", list), false);
  assert.equal(mod.isAllowedAdminEmail(null, list), false);
});

test("imageValidation accepts real PNG/JPEG/WEBP and rejects spoofed HTML/SVG", async () => {
  const mod = await import(imageValidationPath);

  const validPng = new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
  ]);
  const pngRes = mod.validateProductImageBuffer({
    buffer: validPng,
    declaredType: "image/png",
    fileName: "stand 3d.png",
  });
  assert.equal(pngRes.ok, true);
  if (pngRes.ok) {
    assert.equal(pngRes.contentType, "image/png");
    assert.equal(pngRes.safeName, "stand_3d.png");
  }

  const validWebp = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
  ]);
  const webpRes = mod.validateProductImageBuffer({
    buffer: validWebp,
    declaredType: "image/webp",
    fileName: "photo.webp",
  });
  assert.equal(webpRes.ok, true);

  const spoofedHtml = Buffer.from("<script>alert('xss')</script>");
  const badRes = mod.validateProductImageBuffer({
    buffer: spoofedHtml,
    declaredType: "image/png",
    fileName: "evil.png",
  });
  assert.equal(badRes.ok, false);

  const svgRes = mod.validateProductImageBuffer({
    buffer: Buffer.from("<svg onload=alert(1)></svg>"),
    declaredType: "image/svg+xml",
    fileName: "evil.svg",
  });
  assert.equal(svgRes.ok, false);
});

test("productImageUrl rejects dead Firebase hosts and preserves valid R2 URLs", async () => {
  const mod = await import(productImageUrlPath);
  assert.equal(
    mod.resolveProductImageUrl("https://firebasestorage.googleapis.com/v0/b/x/o/a.png"),
    "/images/placeholder.png"
  );
  assert.equal(
    mod.resolveProductImageUrl("https://pub-abc.r2.dev/products/stand.webp"),
    "https://pub-abc.r2.dev/products/stand.webp"
  );
});

test("sanitizeHtml strips scripts and event handlers while preserving safe Tiptap markup", () => {
  const dirty =
    '<p>Base <strong>PLA+</strong></p><script>alert(1)</script><img src=x onerror=alert(2)><a href="javascript:alert(3)">bad</a><a href="https://raketech.ve">ok</a>';
  const clean = sanitizeHtml(dirty, {
    allowedTags: ["p", "strong", "a"],
    allowedAttributes: { a: ["href", "target", "rel"] },
    allowedSchemes: ["https", "http", "mailto"],
  });
  assert.ok(clean.includes("<p>Base <strong>PLA+</strong></p>"));
  assert.ok(!clean.includes("<script"));
  assert.ok(!clean.includes("onerror"));
  assert.ok(!clean.includes("javascript:"));
  assert.ok(clean.includes("https://raketech.ve"));
});
