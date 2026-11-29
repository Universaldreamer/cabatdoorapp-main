const fs = require('fs');
const path = require('path');

const filePath = path.join('components', 'RideCompletionInvoice.tsx');
const content = fs.readFileSync(filePath, 'utf8');

const oldStr = `{/* Action Buttons */}
      {showActions && (
        <div className="flex justify-center gap-4">
          <Button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            {isGeneratingPDF ? 'Generating PDF...' : t('receipt.actions.downloadPdf')}
          </Button>
          <Button
            variant="outline"
            onClick={handlePrint}
            className="flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            {t('receipt.actions.print')}
          </Button>
        </div>
      )}`;

const newStr = `{/* Action Buttons */}
      {showActions && (
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <Button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            variant="default"
            className="flex items-center gap-2 rounded-full px-8 h-12 shadow-md shadow-primary/20 hover:shadow-primary/40 font-medium btn-ripple tracking-wide"
          >
            {isGeneratingPDF ? (
              <>
                <FileText className="w-4 h-4 animate-pulse mr-1" />
                Generating...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-1" />
                {t('receipt.actions.downloadPdf')}
              </>
            )}
          </Button>
          <Button
            variant="outline"
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-full px-8 h-12 font-medium border-border hover:bg-muted shadow-sm tracking-wide"
          >
            <Printer className="w-4 h-4 mr-1" />
            {t('receipt.actions.print')}
          </Button>
        </div>
      )}`;

const newContent = content.replace(oldStr, newStr);

if (newContent !== content) {
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log('Success for invoice');
} else {
  console.log('Failed to match');
}
