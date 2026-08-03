import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

const source = fs.readFileSync("src/features/timer/value-parser.ts", "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const module = { exports: {} };
vm.runInNewContext(output, { module, exports: module.exports, JSON });
const { splitDpValues, splitValues } = module.exports;

const json = '{"duration_s":0,"end_ts":1784615540,"reason":"threshold","seq":217}';
assert.deepEqual([...splitDpValues({ kind: "string" }, json)], [json]);
assert.deepEqual([...splitDpValues({ kind: "string" }, "hello,world")], ["hello,world"]);
assert.deepEqual([...splitDpValues({ kind: "string" }, "first\nsecond")], ["first", "second"]);
assert.deepEqual([...splitValues("1,2，3\n4")], ["1", "2", "3", "4"]);

console.log("Timer value parser regression tests passed.");
