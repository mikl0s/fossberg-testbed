import test from "node:test";
import assert from "node:assert";
import { div } from "./div.js";

test("divides two numbers", () => assert.equal(div(6, 3), 2));
