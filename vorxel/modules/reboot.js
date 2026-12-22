import { isNodeJS } from "../internal/isNodejs.js"
import { returnReport } from "../internal/returnReport.js"
import { isLinux } from "../internal/isLinux.js"

export async function reboot(options = {}) {
    const delay = options.delay ?? 0;

    if (!isNodeJS()) {
        returnReport({
            func: "reboot",
            errors: [
                "Not running in Node.js"
            ]
        })

        return;
    }

    const { exec } = await import("node:child_process");

    if (isLinux()) {
        const time = delay === 0
            ? "now"
            : `+${Math.ceil(delay / 60)}`;

        exec(`shutdown -r ${time}`);
    }
}