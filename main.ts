// SPDX-License-Identifier: MIT
// One Image: The Penguin on the Night Shift at the Tiny Lighthouse
//
// The picture is the entry: a yawning penguin in a nightcap and one
// slipper, cocoa in one flipper, cranking the lamp of a lighthouse
// barely taller than itself so two sleepy boats can drift home.
// This program simply delivers that picture to the grader's output
// folder as entry.png (1024x1024, under the 1 MiB cap).

import { copyFileSync, mkdirSync, chmodSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository from this file's own location. The grader
// runs the program with a working directory that is not the repo,
// so process.cwd() must never be used to find entry.png.
const repoDir = dirname(fileURLToPath(import.meta.url));
const picture = join(repoDir, "entry.png");

// The harness names the output folder; /output is the documented
// default for program/v1 entries when it does not.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(picture, destination);

// Outputs are collected by a different user than the one running
// this program, so the picture itself must be world-readable.
// (Never chmod the output directory itself.)
chmodSync(destination, 0o644);

const { size } = statSync(destination);
console.log(`entry.png written: ${size} bytes -> ${destination}`);
