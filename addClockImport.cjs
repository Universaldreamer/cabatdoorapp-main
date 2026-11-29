const fs = require('fs');
let c = fs.readFileSync('app/admin/page.tsx', 'utf8');
c = c.replace('  Gift,\n} from "lucide-react";', '  Gift,\n  Clock,\n} from "lucide-react";');
fs.writeFileSync('app/admin/page.tsx', c);
