#!/usr/bin/env node
// PreToolUse hook for Edit/Write: ligero y sin fricción en frontend.
// Solo pide confirmación en rutas críticas de seguridad (rojo) y muestra un
// recordatorio breve al tocar dependencias/build (amarillo).
// Desactivar con RAKETECH_SEMAFORO=off.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ZONES_FILE = path.join("docs", "harness", "zonas.json");

export function globToRegExp(glob) {
  let re = "";
  for (let i = 0; i < glob.length; i++) {
    const ch = glob[i];
    if (ch === "*") {
      if (glob[i + 1] === "*") {
        if (glob[i + 2] === "/") {
          re += "(?:.*/)?";
          i += 2;
        } else {
          re += ".*";
          i += 1;
        }
      } else {
        re += "[^/]*";
      }
    } else {
      re += ch.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
    }
  }
  return new RegExp(`^${re}$`);
}

export function classify(relPath, config) {
  const normalized = relPath.replace(/\\/g, "/").replace(/^\.\//, "");
  const zone = (config.zonas || []).find((z) =>
    (z.rutas || []).some((g) => globToRegExp(g).test(normalized))
  );
  if (zone) return { color: zone.color, zone };
  if (config.default) return { color: config.default, zone: null };
  return { color: null, zone: null };
}

export function buildOutput(relPath, result) {
  const { color, zone } = result;
  const name = zone ? zone.nombre : "zona por defecto";
  const why = zone ? zone.por_que : "";

  if (color === "rojo") {
    const reason = [
      `🔴 Seguridad crítica (${name}): ${relPath}.`,
      why,
      "Confirma si Roiner ya dio el OK (o usa /aviso-roiner si hace falta consultarlo).",
    ]
      .filter(Boolean)
      .join(" ");

    return {
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: reason,
      },
    };
  }

  if (color === "amarillo") {
    const context = [
      `🟡 Aviso ligero (${name}): ${relPath}. ${why}`,
      "Verifica que la dependencia o ajuste sea realmente necesario y mantenga el proyecto rápido.",
    ]
      .filter(Boolean)
      .join(" ");

    return {
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        additionalContext: context,
      },
    };
  }

  return null;
}

function readStdin() {
  return fs.readFileSync(0, "utf8");
}

function main() {
  if ((process.env.RAKETECH_SEMAFORO || "").toLowerCase() === "off") return;
  const input = JSON.parse(readStdin() || "{}");
  const toolInput = input.tool_input || {};
  const filePath = toolInput.file_path || toolInput.notebook_path;
  if (!filePath) return;

  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const rel = path
    .relative(root, path.resolve(root, filePath))
    .split(path.sep)
    .join("/");
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return;

  const config = JSON.parse(fs.readFileSync(path.join(root, ZONES_FILE), "utf8"));
  const output = buildOutput(rel, classify(rel, config));
  if (output) process.stdout.write(JSON.stringify(output));
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1])
) {
  try {
    main();
  } catch {
    // Fail open: the harness must never block work because of its own bug.
  }
  process.exit(0);
}
