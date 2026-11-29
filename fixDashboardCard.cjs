const fs = require('fs');
let c = fs.readFileSync('app/dashboard/page.tsx', 'utf8');

// Normalize CRLF to LF
const normalized = c.replace(/\r\n/g, '\n');

const oldBlock = `                    {/* Route context below */}
                     <div className="w-full bg-muted/30 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-muted-foreground">
                         <div className="flex items-center gap-3 w-full md:w-[45%]">
                             <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                             <span className="truncate flex-1 font-medium text-foreground text-xs md:text-sm" title={booking.pickupLocation.address}>{booking.pickupLocation.address}</span>
                         </div>
                         <div className="hidden md:flex items-center w-8">
                            <div className="w-full h-0.5 rounded-full bg-border"></div>
                         </div>
                         <div className="flex items-center gap-3 w-full md:w-[45%]">
                             <div className="w-2.5 h-2.5 rounded-full bg-rose-500 flex-shrink-0 shadow-[0_0_8px_rgba(244,63,94,0.5)]"></div>
                             <span className="truncate flex-1 font-medium text-foreground text-xs md:text-sm" title={booking.destinationLocation.address}>{booking.destinationLocation.address}</span>
                         </div>
                     </div>

                    {/* Actions */}
                    <div className="flex gap-3 w-full sm:w-auto mt-2">
                        <Button
                            variant="outline"
                            className="flex-1 sm:flex-none rounded-xl px-6 font-medium border-border hover:bg-muted shadow-sm h-11"
                            onClick={() => handleViewReceipt(booking)}
                        >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                        </Button>
                        <Button
                            variant="default"
                            className="flex-1 sm:flex-none rounded-xl px-6 shadow-md shadow-primary/20 hover:shadow-primary/40 font-medium h-11"
                            onClick={() => handleViewReceipt(booking)}
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Get Receipt
                        </Button>
                    </div>
                  </div>`;

const newBlock = `                    {/* Compact Horizontal Timeline + Actions Row */}
                    <div className="w-full flex flex-col sm:flex-row sm:items-center gap-3 mt-1">
                      {/* Mini Timeline Trace */}
                      <div className="flex-1 flex items-center gap-3 bg-muted/20 p-3 rounded-2xl border border-border/40 overflow-hidden min-w-0">
                        <div className="flex flex-col items-center shrink-0">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_6px_rgba(16,185,129,0.5)]"></div>
                          <div className="w-0.5 h-3 bg-border my-0.5"></div>
                          <div className="w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_6px_rgba(244,63,94,0.5)]"></div>
                        </div>
                        <div className="flex flex-col gap-1 min-w-0">
                          <p className="truncate font-medium text-foreground text-[11px] leading-tight">{booking.pickupLocation.address}</p>
                          <p className="truncate font-medium text-muted-foreground text-[11px] leading-tight">{booking.destinationLocation.address}</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 shrink-0">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="secondary" size="sm" className="rounded-xl h-10 px-3 bg-amber-100 hover:bg-amber-200 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-900/50">
                              <Gift className="w-4 h-4 mr-1.5" /> Scratch
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                              <DialogTitle>Your Rewards \u{1F381}</DialogTitle>
                            </DialogHeader>
                            <div className="py-4">
                              <ScratchRewardsList userId={(session.user as any).id || (session.user as any)._id} />
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Button variant="outline" size="sm" className="rounded-xl h-10 px-3 border-border hover:bg-muted" onClick={() => handleViewReceipt(booking)}>
                          <Download className="w-4 h-4 mr-1.5 text-muted-foreground" /> Receipt
                        </Button>
                      </div>
                    </div>
                  </div>`;

if (normalized.includes(oldBlock)) {
  const result = normalized.replace(oldBlock, newBlock).replace(/\n/g, '\r\n');
  fs.writeFileSync('app/dashboard/page.tsx', result);
  console.log('Success: Compact timeline + Scratch applied.');
} else {
  // fallback — just search for the actions block
  console.log('Main block not found, trying partial match...');
  const idx = normalized.indexOf('{/* Route context below */}');
  const idx2 = normalized.indexOf('</div>\n                  </div>', idx);
  if (idx !== -1 && idx2 !== -1) {
    const result = (normalized.substring(0, idx) + newBlock + normalized.substring(idx2 + '</div>\n                  </div>'.length)).replace(/\n/g, '\r\n');
    fs.writeFileSync('app/dashboard/page.tsx', result);
    console.log('Success via partial match.');
  } else {
    console.log('Could not find block. Manual edit needed.');
  }
}
