import { state } from "./state";
import "./object-default";
import "./array-default";
import "./computed-key";
import "./nested-default";
import "./array-nested-default";
import "./array-rest-nested";
import "./export-default";
import "./object-plain";
import "./array-plain";
import "./object-rest";
import "./array-rest";
import "./literal-default";
import "./literal-computed";
import "./pure-default";

it("should run a call in a destructuring default, key or nested pattern", () => {
	expect(state.port).toBe(8080);
	expect(state.calls).toEqual([
		"array-default",
		"computed",
		"nested",
		"array-nested",
		"array-rest-nested",
		"export"
	]);
});

it("should keep modules whose destructuring pattern runs code", () => {
	expect(__webpack_modules__["./object-default.js"]).toBeDefined();
	expect(__webpack_modules__["./array-default.js"]).toBeDefined();
	expect(__webpack_modules__["./computed-key.js"]).toBeDefined();
	expect(__webpack_modules__["./nested-default.js"]).toBeDefined();
	expect(__webpack_modules__["./array-nested-default.js"]).toBeDefined();
	expect(__webpack_modules__["./array-rest-nested.js"]).toBeDefined();
	expect(__webpack_modules__["./export-default.js"]).toBeDefined();
});

it("should still drop unused modules whose destructuring runs nothing", () => {
	expect(__webpack_modules__["./object-plain.js"]).not.toBeDefined();
	expect(__webpack_modules__["./array-plain.js"]).not.toBeDefined();
	expect(__webpack_modules__["./object-rest.js"]).not.toBeDefined();
	expect(__webpack_modules__["./array-rest.js"]).not.toBeDefined();
	expect(__webpack_modules__["./literal-default.js"]).not.toBeDefined();
	expect(__webpack_modules__["./literal-computed.js"]).not.toBeDefined();
	expect(__webpack_modules__["./pure-default.js"]).not.toBeDefined();
});
