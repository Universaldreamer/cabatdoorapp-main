const fs = require('fs');
const content = fs.readFileSync('app/admin/page.tsx', 'utf8');

// 1. imports
let newContent = content;
if (!newContent.includes('AdminSidebar')) {
  newContent = newContent.replace('import { Logo }', 'import { Logo }\nimport { AdminSidebar } from "@/components/AdminSidebar";');
}

// 2. Add activeTab state
const stateInsertion = `  const [activeTab, setActiveTab] = useState("bookings");`;
if (!newContent.includes('activeTab, setActiveTab')) {
  newContent = newContent.replace('  const [bookingsLoading, setBookingsLoading] = useState(false);', stateInsertion + '\n  const [bookingsLoading, setBookingsLoading] = useState(false);');
}

// 3. Update the Tabs component to use controlled state
newContent = newContent.replace('<Tabs defaultValue="bookings" className="w-full space-y-6">', '<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex-1 space-y-6">');

// 4. Remove the TabsList completely since the sidebar handles navigation
const tabsListRegex = /<div className="bg-white p-1 rounded-xl shadow-sm border inline-flex w-full md:w-auto overflow-x-auto">[\s\S]*?<\/TabsList>\s*<\/div>/g;
newContent = newContent.replace(tabsListRegex, '');

// 5. Wrap the main content with the Sidebar layout
const mainStartRegex = /<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">/;
const replacementMain = `<div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex gap-8">
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 py-8 space-y-8 w-full max-w-full overflow-hidden">`;

newContent = newContent.replace(mainStartRegex, replacementMain);

// 6. Close the flex div before ending
const mainEndRegex = /<\/main>\s*<\/div>\s*\)\s*;\s*\}/;
newContent = newContent.replace(mainEndRegex, `</main>\n      </div>\n    </div>\n  );\n}`);

// 7. Fix dark mode backgrounds from bg-white and text-gray-900
newContent = newContent.replace(/bg-white/g, 'bg-card text-card-foreground');
newContent = newContent.replace(/bg-gray-50\/50/g, 'bg-background');
newContent = newContent.replace(/text-gray-900/g, 'text-foreground');
newContent = newContent.replace(/text-gray-600/g, 'text-muted-foreground');
newContent = newContent.replace(/bg-gray-100/g, 'bg-muted');

// Admin bookings map block string replace to guarantee it's not overriding the component styles inside loop
newContent = newContent.replace(/bg-card text-card-foreground p-1 rounded-xl/g, 'bg-card border rounded-xl');

fs.writeFileSync('app/admin/page.tsx', newContent, 'utf8');
console.log('Refactored Admin Dashboard');
