import { normalizePath } from "../../src/api/path.ts";

let input = "";
let actual = "";
let expected = "";

export function normalize(path: "a/../../b" | "a/../.." | "a/../../.." | "./a/../../b"): void {
    input = path;
    actual = normalizePath(path);
    expected = path.endsWith("b") ? "../b" : path.endsWith("../../..") ? "../.." : "..";
}

export function retainsUnresolvedParentSegments(): boolean {
    return input === "" || actual === expected;
}
