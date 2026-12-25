const fs = require('node:fs');
const path = require('node:path');
const excuse = "I wrapped your gift so carefully that I gift-wrapped the scissors inside. I'm negotiating their release tonight.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), excuse, 'utf8');
