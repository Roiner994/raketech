import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { buildOutput, classify } from "./semaforo.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const config = JSON.parse(
  fs.readFileSync(path.join(root, "docs", "harness", "zonas.json"), "utf8")
);

test("red zone only guards real security & backend upload boundaries", () => {
  const redPaths = [
    "firestore.rules",
    "storage.rules",
    "apps/admin/src/lib/adminAuth.ts",
    "apps/admin/src/lib/verifyFirebaseIdToken.ts",
    "apps/admin/src/app/api/uploads/product-image/route.ts",
    "apps/admin/src/lib/r2/upload.ts",
    "packages/ui/src/lib/sanitizeHtml.ts",
    "scripts/seed_firestore.mjs",
  ];

  for (const p of redPaths) {
    const res = classify(p, config);
    assert.equal(res.color, "rojo", `Expected ${p} to be rojo, got ${res.color}`);
    const output = buildOutput(p, res);
    assert.equal(output?.hookSpecificOutput?.permissionDecision, "ask");
  }
});

test("yellow zone gives a soft context reminder for dependencies and build config", () => {
  const yellowPaths = [
    "package.json",
    "apps/storefront-physical/package.json",
    "apps/storefront-physical/next.config.ts",
    "packages/ui/package.json",
  ];

  for (const p of yellowPaths) {
    const res = classify(p, config);
    assert.equal(res.color, "amarillo", `Expected ${p} to be amarillo, got ${res.color}`);
    const output = buildOutput(p, res);
    assert.ok(output?.hookSpecificOutput?.additionalContext?.includes("Aviso ligero"));
    assert.equal(output?.hookSpecificOutput?.permissionDecision, undefined);
  }
});

test("frontend storefront, admin UI and shared UI components have zero friction (green)", () => {
  const greenPaths = [
    "apps/storefront-physical/src/app/page.tsx",
    "apps/storefront-physical/src/app/catalog/page.tsx",
    "apps/storefront-physical/src/components/PhysicalHero.tsx",
    "apps/admin/src/app/dashboard/physical/page.tsx",
    "packages/ui/src/components/StorefrontProductGrid.tsx",
    "packages/ui/src/components/CartDrawer.tsx",
    "packages/ui/src/hooks/useCart.ts",
  ];

  for (const p of greenPaths) {
    const res = classify(p, config);
    assert.equal(res.color, null, `Expected ${p} to be green/null, got ${res.color}`);
    assert.equal(buildOutput(p, res), null);
  }
});
