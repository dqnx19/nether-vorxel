import { isNodeJS } from "./isNodejs.js";

export function isWindows() {
    if (!isNodeJS()) {
        return false;
    }

    return process.platform === "win32";
}