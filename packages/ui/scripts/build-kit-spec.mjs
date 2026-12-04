#!/usr/bin/env node
/**
 * build-kit-spec.mjs - the single generator of the kit reference.
 *
 * It replaces gen-agent-index.mjs (regex-based, markdown only). Why the change: that
 * one knew the component name and the prop rows, but not the DEFAULTS, the variants
 * or when to use a component - and that is exactly what an agent, the lint and any
 * future export (showcase, Figma) are missing. Parsing goes through the TypeScript
 * API, not a regexp, so props are read together with their type, comment and
 * default value.
 *
 * Two outputs from ONE pass, so that markdown and json do not drift apart:
 *   AGENT-INDEX.md - the previous contract (external tooling refers to it: a design
 *                    skill and a UI lint script), now with defaults and variants;
 *   kit-spec.json  - a structure for machines: components, props, variants, tokens.
 *
 * The source of truth is the source code. Do not edit these two files by hand.
 *
 * Run:     node scripts/build-kit-spec.mjs
 *          node scripts/build-kit-spec.mjs --check   # is it stale (for CI)
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const HERE = dirname(fileURLToPath(import.meta.url));
const UI = dirname(HERE);
const ROOT = dirname(dirname(UI));
const SRC = join(UI, "src");
const TOKENS_TS = join(ROOT, "packages", "tokens", "build", "tokens.ts");

const require = createRequire(join(ROOT, "package.json"));
const ts = require("typescript");

const SKIP = /\.bak-|\.test\.|^index\.ts$/;

/** The JSDoc text before a node, without the asterisks. */
function docOf(node, text) {
  const ranges = ts.getLeadingCommentRanges(text, node.pos) || [];
  const block = ranges
    .map((r) => text.slice(r.pos, r.end))
    .filter((t) => t.startsWith("/**"))
    .pop();
  if (!block) return "";
  return block
    .replace(/^\/\*\*/, "")
    .replace(/\*\/$/, "")
    .split("\n")
    .map((l) => l.replace(/^\s*\* ?/, "").trimEnd())
    .join("\n")
    .trim();
}

/** The first meaningful line of the description - "what it is", in one line. */
function summaryOf(doc) {
  const first = doc.split("\n").find((l) => l.trim());
  return (first || "").replace(/\s+/g, " ").trim();
}

/** Defaults from the destructuring of the component's parameters. */
function defaultsOf(fn) {
  const out = {};
  const p = fn?.parameters?.[0];
  if (!p || !ts.isObjectBindingPattern(p.name)) return out;
  for (const el of p.name.elements) {
    if (el.initializer) out[el.name.getText()] = el.initializer.getText();
  }
  return out;
}

/** The component body, including forwardRef/memo wrappers. */
function implOf(decl) {
  const init = decl.initializer;
  if (!init) return null;
  if (ts.isCallExpression(init)) {
    return (
      init.arguments.find((a) => ts.isFunctionExpression(a) || ts.isArrowFunction(a)) || null
    );
  }
  if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) return init;
  return null;
}

/** Members of a type literal as rows of the props table. */
function membersOf(node, text) {
  return node.members
    .filter((m) => m.name)
    .map((m) => ({
      name: m.name.getText(),
      type: m.type ? m.type.getText().replace(/\s+/g, " ") : "unknown",
      optional: Boolean(m.questionToken),
      doc: summaryOf(docOf(m, text)),
    }));
}

function parseFile(file) {
  const text = readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const fileDoc = sf.statements[0] ? docOf(sf.statements[0], text) : "";
  const comps = [];
  const propTypes = {};
  const unions = {};
  // Any exported type literal: another component's Props may refer to it
  // through an intersection (`InputProps = FieldAria & {...}`).
  const shapes = {};
  // Props type -> names of the types mixed in by an intersection.
  const mixins = {};

  for (const st of sf.statements) {
    const exported = st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (!exported) continue;

    if (ts.isTypeAliasDeclaration(st)) {
      const name = st.name.text;
      if (ts.isUnionTypeNode(st.type)) {
        const members = st.type.types
          .map((t) => (ts.isLiteralTypeNode(t) ? t.literal.getText().replace(/["']/g, "") : null))
          .filter(Boolean);
        if (members.length) unions[name] = members;
      }
      if (ts.isTypeLiteralNode(st.type)) {
        shapes[name] = membersOf(st.type, text);
        if (/Props$/.test(name)) propTypes[name] = shapes[name];
      }
      // `A & { ... }`: own props are taken from the literals, mixed-in types are
      // remembered by name - build() will fetch them from the shapes of all files.
      // Previously such a Props silently dropped out of the index entirely.
      if (/Props$/.test(name) && ts.isIntersectionTypeNode(st.type)) {
        propTypes[name] = st.type.types.filter(ts.isTypeLiteralNode).flatMap((t) => membersOf(t, text));
        mixins[name] = st.type.types.filter(ts.isTypeReferenceNode).map((t) => t.typeName.getText());
      }
    }

    if (ts.isInterfaceDeclaration(st) && /Props$/.test(st.name.text)) {
      propTypes[st.name.text] = membersOf(st, text);
    }

    if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations) {
        const name = d.name.getText();
        if (!/^[A-Z]\w*$/.test(name)) continue;
        const impl = implOf(d);
        if (!impl) continue;
        comps.push({ name, defaults: defaultsOf(impl) });
      }
    }
    if (ts.isFunctionDeclaration(st) && st.name && /^[A-Z]\w*$/.test(st.name.text)) {
      comps.push({ name: st.name.text, defaults: defaultsOf(st) });
    }
  }
  return { file: basename(file), doc: fileDoc, comps, propTypes, unions, shapes, mixins };
}

/** Scales from the built tokens.ts: Style Dictionary prints a group as one JSON line. */
function readScales() {
  if (!existsSync(TOKENS_TS)) return { scales: {}, theme: null };
  const code = readFileSync(TOKENS_TS, "utf8");
  const scales = {};
  for (const m of code.matchAll(/^export const (\w+) = (\{.*\}) as const;$/gm)) {
    try {
      scales[m[1]] = JSON.parse(m[2]);
    } catch {
      /* the format has changed - stay silent rather than lie */
    }
  }
  let theme = null;
  const light = code.match(/const _light: ThemeData = (\{.*\});$/m);
  if (light) {
    try {
      theme = JSON.parse(light[1]);
    } catch {
      theme = null;
    }
  }
  return { scales, theme };
}

function build() {
  const files = readdirSync(SRC)
    .filter((f) => /\.tsx?$/.test(f) && !SKIP.test(f))
    .sort();

  const mods = files.map((f) => parseFile(join(SRC, f)));
  const shapes = Object.assign({}, ...mods.map((m) => m.shapes));

  const components = [];
  for (const mod of mods) {
    for (const c of mod.comps) {
      const own = mod.propTypes[`${c.name}Props`] || [];
      const mixed = (mod.mixins[`${c.name}Props`] || []).flatMap((n) => shapes[n] || []);
      const props = [...own, ...mixed];
      const variants = {};
      for (const p of props) {
        const key = p.type.trim();
        if (mod.unions[key]) variants[p.name] = mod.unions[key];
        else if (/^("[^"]*"\s*\|\s*)+"[^"]*"$/.test(key)) {
          variants[p.name] = key.split("|").map((s) => s.trim().replace(/"/g, ""));
        }
      }
      components.push({
        name: c.name,
        file: `src/${mod.file}`,
        summary: summaryOf(mod.doc),
        doc: mod.doc,
        props: props.map((p) => ({ ...p, default: c.defaults[p.name] ?? null })),
        variants,
      });
    }
  }

  const { scales, theme } = readScales();
  const indexText = readFileSync(join(SRC, "index.ts"), "utf8");
  const exports = [
    ...new Set(
      [...indexText.matchAll(/export\s+\{([^}]+)\}/g)]
        .flatMap((m) => m[1].split(","))
        .map((s) => s.replace(/\s+as\s+\w+/, "").replace(/^type\s+/, "").trim())
        .filter(Boolean),
    ),
  ].sort();

  return {
    package: "@rukin/ui",
    generated_by: "packages/ui/scripts/build-kit-spec.mjs",
    hand_edit: "no - the generator overwrites this file",
    theme: {
      access: "const { C, PRIO, STATUS, dark } = useTheme()",
      // The theme flag is a SIBLING of the palette, not its field: C.dark does not exist (silently undefined).
      flag: "dark comes next to C, not inside it",
      provider: "<ThemeProvider dark={boolean}>",
      colours: theme ? Object.keys(theme.C || {}) : [],
      prio: theme ? Object.keys(theme.PRIO || {}) : [],
    },
    scales,
    exports,
    // Exported ones only: an internal part (DialogClose) cannot be imported.
    components: components
      .filter((c) => exports.includes(c.name))
      .sort((a, b) => a.name.localeCompare(b.name)),
  };
}

function toMarkdown(spec) {
  const L = [
    "# UI kit: reference for a coding agent",
    "",
    "Generated from the sources: `node packages/ui/scripts/build-kit-spec.mjs`.",
    "Do not edit by hand - it will be overwritten. The machine version of the same is `kit-spec.json`.",
    "The human version is the showcase in `apps/kit`.",
    "",
    "Always import from the package root:",
    "",
    "```ts",
    'import { Button, Card, DetailSheet } from "@rukin/ui";',
    'import { C, FS, FW, R, SP, FONT } from "@rukin/tokens";',
    "```",
    "",
    "## Tokens (the real keys - do not invent your own)",
    "",
  ];
  for (const [group, obj] of Object.entries(spec.scales)) {
    const pairs = Object.entries(obj).map(([k, v]) => {
      const val = typeof v === "object" ? `{${Object.keys(v).join("|")}}` : String(v);
      return `${k}=${val.length > 40 ? val.slice(0, 40) + "…" : val}`;
    });
    L.push(`- **${group}**: ${pairs.join(", ")}`);
  }
  if (spec.theme.colours.length) {
    L.push(
      `- **C** (colours) - only through \`makeTheme(dark)\`, not a separate export: ${spec.theme.colours.join(", ")}`,
    );
    L.push(`- **PRIO**: ${spec.theme.prio.join(", ")} (each: label, fg, dot)`);
    L.push("- `makeTheme(dark)` returns: C, AUTHORS, TAG_STYLE, PRIO, STATUS, SOLID, dark");
    L.push("- **SOLID** (a fill + the text on it, 4.5:1 contrast in both themes): neutral, success, warning, error (each: bg, fg)");
    L.push(`- Theme flag: ${spec.theme.flag} - \`${spec.theme.access}\``);
  }
  L.push("", `## Components (${spec.components.length})`, "");

  for (const c of spec.components) {
    L.push(`### ${c.name}  \`${c.file.replace(/^src\//, "")}\``);
    if (c.summary) L.push(c.summary);
    if (c.props.length) {
      L.push("```ts");
      for (const p of c.props) {
        const def = p.default ? ` = ${p.default}` : "";
        const note = p.doc ? `   // ${p.doc}` : "";
        L.push(`${p.name}${p.optional ? "?" : ""}: ${p.type}${def}${note}`);
      }
      L.push("```");
    } else {
      L.push("_props are not declared as a separate type - see the source_");
    }
    const vars = Object.entries(c.variants);
    if (vars.length) {
      L.push(`Variants: ${vars.map(([k, v]) => `${k} = ${v.join(" | ")}`).join("; ")}`);
    }
    L.push("");
  }
  return L.join("\n");
}

const spec = build();
const jsonPath = join(UI, "kit-spec.json");
const mdPath = join(UI, "AGENT-INDEX.md");
const json = JSON.stringify(spec, null, 2) + "\n";
const md = toMarkdown(spec);

if (process.argv.includes("--check")) {
  const staleJson = !existsSync(jsonPath) || readFileSync(jsonPath, "utf8") !== json;
  const staleMd = !existsSync(mdPath) || readFileSync(mdPath, "utf8") !== md;
  if (staleJson || staleMd) {
    console.error(
      `the kit reference is stale (${[staleJson && "kit-spec.json", staleMd && "AGENT-INDEX.md"]
        .filter(Boolean)
        .join(", ")}) - run npm run spec in packages/ui`,
    );
    process.exit(1);
  }
  console.log("the kit reference is fresh");
  process.exit(0);
}

writeFileSync(jsonPath, json);
writeFileSync(mdPath, md);
const withDefaults = spec.components.filter((c) => c.props.some((p) => p.default)).length;
const withVariants = spec.components.filter((c) => Object.keys(c.variants).length).length;
console.log(
  `kit-spec.json + AGENT-INDEX.md: ${spec.components.length} components ` +
    `(${withDefaults} with defaults, ${withVariants} with variants), ` +
    `${Object.keys(spec.scales).length} scales, ${spec.exports.length} exports`,
);
