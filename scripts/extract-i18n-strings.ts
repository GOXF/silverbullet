// Extracts the user-facing strings of the client into a translation
// inventory for the zh-CN localization (see docs/zh-CN-localization-plan.md).
//
//   npx tsx scripts/extract-i18n-strings.ts
//
// Writes docs/zh-CN-string-inventory.json and prints the counts. Re-run it
// after the source changes; P0/P1/P2 translate from this list, one batch
// per PR. Keys are the English strings themselves (see plug-api/lib/i18n.ts).
//
// Method: parse client/, plugs/ and plug-api/ with the TypeScript compiler
// (string literals, template literals and JSX text; test files excluded),
// drop module paths and object keys, then flag (not drop) strings that look
// like code — translators review the suspects. Levels by file location:
// P2 = plugs/, P0 = core UI surfaces, P1 = the rest (help/error messages).
// The Lua `label`/`description` strings of libraries/Library/Std/Config.md
// are listed separately: the Configuration tab renders them through t()
// (P0 work), so they are translation keys too.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "docs/zh-CN-string-inventory.json");

const SOURCE_DIRS = ["client", "plugs", "plug-api"];
const P0_DIRS = [
  "client/components/",
  "client/workbench/",
  "client/dashboard/",
  "client/config_management/",
  "client/codemirror/",
  "client/navigator/",
  "client/auth/",
  "client/capture/",
  "client/search/",
  "plug-api/ui/",
];
const P0_FILES = [
  "client/editor_ui.tsx",
  "client/editor_commands.ts",
  "client/action_buttons.ts",
];

type Entry = {
  key: string;
  level: "P0" | "P1" | "P2" | "suspect" | "lua";
  file: string;
  line: number;
  occurrences: number;
  files: string[];
  hasInterpolation: boolean;
  suspectReason?: string;
};

function walk(dir: string, out: string[]): void {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (name === "node_modules") continue;
      walk(p, out);
    } else if (/\.(ts|tsx)$/.test(name) && !/\.test\.(ts|tsx)$/.test(name)) {
      // Test helpers and checked-in generated files are not UI text.
      if (/test_util/i.test(name) || /\.generated\./.test(name)) continue;
      out.push(p);
    }
  }
}

/** Why this string looks like code rather than UI text, if any. */
function suspectReason(text: string): string | undefined {
  if (text.startsWith("_") || text.startsWith("--")) return "identifier";
  if (text.includes("calc(") || text.includes("var(--")) return "CSS";
  // A sentence fragment, not a standalone string (e.g. ", retrying").
  if (/^[,;:.!?—–\-…#?()]/.test(text)) return "fragment";
  if (!/\s/.test(text) && !/[\u4e00-\u9fff]/.test(text)) {
    if (/^[a-z][a-z0-9_-]*$/.test(text)) return "lowercase identifier";
    if (/^[A-Z][A-Z0-9_]+$/.test(text)) return "CONSTANT";
    if (text.includes("/") || text.includes("\\")) return "path-like";
    if (/\.(ts|tsx|js|mjs|json|md|css|html|png|svg)$/.test(text)) {
      return "file extension";
    }
    if (text.startsWith("http://") || text.startsWith("https://")) {
      return "URL";
    }
  }
  if (/[;{}]/.test(text.replace(/\{\w+\}/g, ""))) return "code fragment";
  return undefined;
}

function levelFor(file: string): "P0" | "P1" | "P2" {
  if (file.startsWith("plugs/")) return "P2";
  if (P0_DIRS.some((d) => file.startsWith(d)) || P0_FILES.includes(file)) {
    return "P0";
  }
  return "P1";
}

function templateText(node: ts.TemplateExpression, _text: string): string {
  let out = node.head.text;
  for (const span of node.templateSpans) {
    const expr = span.expression;
    out += ts.isIdentifier(expr) ? `{${expr.text}}` : "{…}";
    out += span.literal.text;
  }
  return out;
}

const entries = new Map<string, Entry>();

function add(text: string, file: string, line: number): void {
  const key = text.replace(/\s+/g, " ").trim();
  if (key.length < 2 || key.length > 300) return;
  if (!/[A-Za-z\u4e00-\u9fff]/.test(key)) return;
  if (/^\d+$/.test(key)) return;
  const reason = suspectReason(key);
  const existing = entries.get(key);
  if (existing) {
    existing.occurrences++;
    if (existing.files.length < 5 && !existing.files.includes(file)) {
      existing.files.push(file);
    }
    return;
  }
  entries.set(key, {
    key,
    level: reason ? "suspect" : levelFor(file),
    file,
    line,
    occurrences: 1,
    files: [file],
    hasInterpolation: /\{\w+\}|\{…\}/.test(key),
    ...(reason ? { suspectReason: reason } : {}),
  });
}

function isModuleSpecifier(node: ts.Node): boolean {
  const parent = node.parent;
  return (
    ts.isImportDeclaration(parent) ||
    ts.isExportDeclaration(parent) ||
    ts.isExternalModuleReference(parent) ||
    (ts.isCallExpression(parent) &&
      parent.arguments.includes(node as ts.Expression) &&
      parent.expression.getText() === "require")
  );
}

function isObjectKey(node: ts.Node): boolean {
  const parent = node.parent;
  return (
    (ts.isPropertyAssignment(parent) && parent.name === node) ||
    (ts.isPropertySignature(parent) && parent.name === node) ||
    (ts.isEnumMember(parent) && parent.name === node)
  );
}

/** Code samples (e.g. the `code` field of syscall definitions) are not UI text. */
function isCodeSample(node: ts.Node): boolean {
  const parent = node.parent;
  return (
    ts.isPropertyAssignment(parent) &&
    ts.isIdentifier(parent.name) &&
    parent.name.text === "code"
  );
}

for (const dir of SOURCE_DIRS) {
  const files: string[] = [];
  walk(path.join(ROOT, dir), files);
  for (const file of files) {
    const rel = path.relative(ROOT, file);
    const text = readFileSync(file, "utf8");
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
    const visit = (node: ts.Node): void => {
      if (
        ts.isStringLiteral(node) ||
        ts.isNoSubstitutionTemplateLiteral(node)
      ) {
        if (
          !isModuleSpecifier(node) &&
          !isObjectKey(node) &&
          !isCodeSample(node)
        ) {
          add(
            node.text,
            rel,
            sf.getLineAndCharacterOfPosition(node.getStart()).line + 1,
          );
        }
      } else if (ts.isTemplateExpression(node)) {
        if (!isCodeSample(node)) {
          add(
            templateText(node, text),
            rel,
            sf.getLineAndCharacterOfPosition(node.getStart()).line + 1,
          );
        }
      } else if (ts.isJsxText(node)) {
        add(
          node.text,
          rel,
          sf.getLineAndCharacterOfPosition(node.getStart()).line + 1,
        );
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
}

// Lua schema strings: labels/descriptions of libraries/Library/Std/Config.md.
// They render through t() in the Configuration tab, so they are P0 keys.
const configMd = readFileSync(
  path.join(ROOT, "libraries/Library/Std/Config.md"),
  "utf8",
);
for (const m of configMd.matchAll(
  /(?:label|description)\s*=\s*"((?:[^"\\]|\\.)*)"/g,
)) {
  const key = m[1].replace(/\\"/g, '"');
  if (key.length < 2) continue;
  if (!entries.has(key)) {
    entries.set(key, {
      key,
      level: "lua",
      file: "libraries/Library/Std/Config.md",
      line: 0,
      occurrences: 1,
      files: ["libraries/Library/Std/Config.md"],
      hasInterpolation: false,
    });
  }
}

const list = [...entries.values()].sort(
  (a, b) => a.level.localeCompare(b.level) || a.key.localeCompare(b.key),
);
const counts: Record<string, number> = {};
for (const e of list) counts[e.level] = (counts[e.level] ?? 0) + 1;

const out = {
  generated: new Date().toISOString().slice(0, 10),
  source:
    "client/ + plugs/ + plug-api/ (TS/TSX, tests excluded) + Std Config.md Lua labels",
  method:
    "TypeScript AST: string literals, template literals, JSX text. Module paths and object keys dropped; code-like strings kept as 'suspect' for review. Keys are the English strings themselves.",
  counts: { total: list.length, ...counts },
  entries: list,
};
writeFileSync(OUT, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${OUT}`);
console.log(JSON.stringify(out.counts, null, 2));
