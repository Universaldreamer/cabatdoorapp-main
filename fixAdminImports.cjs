const fs = require('fs');
let c = fs.readFileSync('app/admin/page.tsx', 'utf8');

// 1. Add Clock to lucide-react import if missing
if (!c.includes('  Clock,')) {
  c = c.replace('  Gift,\n} from "lucide-react";', '  Gift,\n  Clock,\n} from "lucide-react";');
}

// 2. Remove duplicate Logo import (line 73)
c = c.replace(/import { Logo } from "@\/components\/logo\/logo";\nimport { Logo } from "@\/components\/logo\/logo";/, 'import { Logo } from "@/components/logo/logo";');

// Also handle the case where they appear non-consecutively but Logo appears twice in the file
const logoMatches = (c.match(/import { Logo } from "@\/components\/logo\/logo";/g) || []).length;
if (logoMatches > 1) {
  // Remove the second occurrence
  let firstFound = false;
  c = c.replace(/import { Logo } from "@\/components\/logo\/logo";/g, (match) => {
    if (!firstFound) { firstFound = true; return match; }
    return '';
  });
  // Clean up any blank line left
  c = c.replace(/\n\n\n/g, '\n\n');
}

fs.writeFileSync('app/admin/page.tsx', c);
console.log('Fixed: Clock added, duplicate Logo removed.');
console.log('Clock present:', c.includes('  Clock,'));
console.log('Logo count:', (c.match(/import { Logo }/g) || []).length);
