const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'app', '[...slug]', 'CityToCityClient.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Replace CRLF with LF for simpler matching
const normalized = content.replace(/\r\n/g, '\n');

const callButtonBlock = `<Button size="lg" variant="outline" asChild className="gap-2">
                  <a href="tel:+917654466209">
                    <Phone className="w-4 h-4" />
                    {t('common.call')}: +91-7654466209
                  </a>
                </Button>`;

const whatsappButton = `{/* Pre-filled WhatsApp Deep Link – Agent-Ready (Audit §5.4) */}
                <Button size="lg" variant="outline" asChild className="gap-2 border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-950">
                  <a
                    href={\`https://wa.me/917654466209?text=\${encodeURIComponent(\`Book cab from \${fromCity.name} to \${toCity.name} – Swift Dzire – CabAtDoor\`)}\`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📱 WhatsApp Booking
                  </a>
                </Button>
                `;

if (normalized.includes(callButtonBlock)) {
  const updated = normalized.replace(callButtonBlock, whatsappButton + callButtonBlock);
  // Write back with CRLF to preserve original style
  fs.writeFileSync(filePath, updated.replace(/\n/g, '\r\n'), 'utf8');
  console.log('✅ WhatsApp deep link added successfully');
} else {
  console.log('❌ Target block not found after normalization');
  const idx = normalized.indexOf('tel:+917654466209');
  console.log(JSON.stringify(normalized.substring(idx - 50, idx + 250)));
}
