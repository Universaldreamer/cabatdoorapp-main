const fs = require('fs');
let c = fs.readFileSync('app/admin/page.tsx', 'utf8');

// Normalize line endings, do replacement, then write back
const normalized = c.replace(/\r\n/g, '\n');
const replaced = normalized.replace('  Gift,\n} from "lucide-react";', '  Gift,\n  Clock,\n} from "lucide-react";');
// Restore CRLF
const result = replaced.replace(/\n/g, '\r\n');
fs.writeFileSync('app/admin/page.tsx', result);
const verify = (fs.readFileSync('app/admin/page.tsx', 'utf8').match(/Clock/g) || []).length;
console.log('Done. Clock occurrences in file:', verify);
