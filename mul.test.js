import test from "node:test";
import assert from "node:assert";
import { mul } from "./mul.js";

test("multiplies two numbers", () => assert.equal(mul(2, 3), 6));
