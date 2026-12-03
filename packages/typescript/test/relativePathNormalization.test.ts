import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizePath } from "../src/api/path.ts";

test("relative normalization preserves parents after cancelling the first segment", () => {
    for (const [input, expected] of [
        ["a/..", ""],
        ["a/../../b", "../b"],
        ["a/../..", ".."],
        ["a/../../..", "../.."],
        ["foo/../../b", "../b"],
        ["foo/bar/../../../b", "../b"],
        ["a/../../a/../..", "../.."],
        ["../foo/../..", "../.."],
        ["./a/../../b", "../b"],
        ["a/../../b/", "../b/"],
        ["/a/../../b", "/b"],
        ["c:/a/../../b", "c:/b"],
    ]) {
        assert.strictEqual(normalizePath(input), expected, input);
    }
});
