const fs = require('node:fs');
const path = require('node:path');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const line = "I ordered your gift early, but it arrived at my place first and has been pretending the wrapping paper is a privacy screen. I'm bringing it tomorrow.";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line);
