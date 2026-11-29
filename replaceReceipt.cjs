const fs = require('fs');
const path = require('path');

function replaceButtons(filename) {
  const filePath = path.join('components', filename);
  if (!fs.existsSync(filePath)) return;
  
  const content = fs.readFileSync(filePath, 'utf8');

  // Regex to match the Action Buttons block
  const buttonRegex = /\{\/\* Action Buttons \*\/\}[\s\S]*?(?=\{\/\* (Receipt|Invoice) Content \*\/\}| <div ref=\{receiptRef\})/i;
  
  const updated = `{/* Action Buttons */}
      {showActions && (
        <div className="flex flex-wrap gap-3 justify-end mb-4 pr-4">
          <Button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            variant="default"
            className="gap-2 rounded-full px-6 shadow-md shadow-primary/20 hover:shadow-primary/40 font-medium btn-ripple"
          >
            {isGeneratingPDF ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t('receipt.generating')}
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                {t('receipt.downloadPDF')}
              </>
            )}
          </Button>
          <Button
            onClick={handlePrint}
            variant="outline"
            className="gap-2 rounded-full px-6 font-medium border-border hover:bg-muted shadow-sm"
          >
            <Printer className="w-4 h-4" />
            {t('receipt.print')}
          </Button>
        </div>
      )}

      `;

  const newContent = content.replace(buttonRegex, updated);
  
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Successfully replaced buttons in ${filename}`);
  } else {
    console.log(`Failed to find match in ${filename}`);
  }
}

replaceButtons('BookingReceipt.tsx');
replaceButtons('RideCompletionInvoice.tsx');
