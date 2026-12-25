const fs = require('node:fs');
const path = require('node:path');
const excuse = "I wrapped your gift so carefully that I gift-wrapped the scissors inside. I'm negotiating their release tonight.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.txt'), excuse, 'utf8');
