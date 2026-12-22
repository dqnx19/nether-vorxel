import { isNodeJS } from "./isNodejs.js";

export function isMacOS() {
    if (!isNodeJS()) {
        return false;
    }

    return process.platform === "darwin";
}