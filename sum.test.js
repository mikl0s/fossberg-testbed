import test from "node:test";
import assert from "node:assert";
import { add } from "./sum.js";

test("adds two numbers", () => assert.equal(add(2, 3), 5));
