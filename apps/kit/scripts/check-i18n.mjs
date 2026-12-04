// The showcase keeps its texts in English in the source and their Russian in src/i18n.ru.ts.
// This check fails when a tr()/trf() text has no Russian entry: such a text would stay
// English on a Russian page without anyone noticing. Run: npm run i18n:check
import ts from "typescript";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
const DIR = fileURLToPath(new URL("../src/", import.meta.url));
const used = new Set();
for (const f of ["sections.tsx", "screens.tsx", "App.tsx", "ui-bits.tsx"]) {
  const sf = ts.createSourceFile(f, fs.readFileSync(DIR + f, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const visit = (n) => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && (n.expression.text === "tr" || n.expression.text === "trf")) {
      const a = n.arguments[0];
      if (a && (ts.isStringLiteral(a) || ts.isNoSubstitutionTemplateLiteral(a))) used.add(a.text);
      // a computed text (a status label from the tokens) is covered by entries added by hand
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
}
const dsf = ts.createSourceFile("ru.ts", fs.readFileSync(DIR + "i18n.ru.ts", "utf8"), ts.ScriptTarget.Latest, true);
const keys = new Set();
const v = (n) => { if (ts.isPropertyAssignment(n)) { const k = n.name; keys.add(ts.isComputedPropertyName(k) ? k.expression.text : k.text); } ts.forEachChild(n, v); };
v(dsf);
const missing = [...used].filter((k) => !keys.has(k));
console.log(`i18n: ${used.size} texts in the source, ${keys.size} dictionary entries, ${missing.length} without Russian`);
for (const m of missing) console.log("  no Russian entry:", JSON.stringify(m.slice(0, 90)));
process.exit(missing.length ? 1 : 0);
