import { isNodeJS } from "../internal/isnodejs.js"
import { isLinux } from "../internal/islinux.js"
import { isWindows } from "../internal/iswindows.js"
import { isMacOS } from "../internal/ismacos.js"

import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export async function getPartitions() {
    if (!isNodeJS()) {
        returnReport({
            func: "getPartitions",
            errors: [
                "Not running in Node.js"
            ]
        })

        return;
    }

    const partitions = []

    if (isLinux()) {
        const output = await execFileAsync("lsblk", [
            "--json",
            "--bytes",
            "--output",
            "PATH,SIZE,FSTYPE,LABEL,MOUNTPOINTS,RO,TYPE"
        ])

        const json = JSON.parse(output.stdout).blockdevices.filter(
            device => device.type === "part"
        );


        json.forEach(object => {
            partitions.push({
                path: object.path,
                size: object.size,
                filesystem: object.fstype,
                name: object.label,
                mountpoints: object.mountpoints,
                readonly: object.ro
            })
        });
    }

    if (isWindows()) {
        returnReport({
            func: "getPartitions",
            errors: [
                "Windows is not supported"
            ]
        })
    }

    if (isMacOS()) {
        returnReport({
            func: "getPartitions",
            errors: [
                "MacOS is not supported"
            ]
        })
    }

    return partitions;
}