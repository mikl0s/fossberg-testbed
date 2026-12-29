import test from "node:test";
import assert from "node:assert";
import { sub } from "./sub.js";

test("subtracts two numbers", () => assert.equal(sub(5, 3), 2));
