import { isNodeJS } from "./isNodejs.js";

export function isLinux() {
    if (!isNodeJS()) {
        return false;
    }

    return process.platform === "linux";
}