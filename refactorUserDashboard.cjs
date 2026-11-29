const fs = require('fs');

const path = 'app/dashboard/page.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Add UserSidebar import
if (!content.includes('UserSidebar')) {
  content = content.replace('import { Logo }', 'import { Logo }\nimport { UserSidebar } from "@/components/UserSidebar";');
}

// 2. Wrap main in flex and remove redundant scratch list (we will put it in the compact design or sidebar)
const mainStart = '<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">';
const replacementStart = `<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-8">
        <UserSidebar />
        <main className="flex-1 py-8 space-y-8 w-full max-w-full overflow-hidden">`;

content = content.replace(mainStart, replacementStart);

// Close the flex div before Footer or ending div
const mainEndMatch = /<\/main>\s*<\/div>\s*\)\s*;\s*\}/;
content = content.replace(mainEndMatch, `</main>\n      </div>\n    </div>\n  );\n}`);

// Remove hardcoded Scratch Rewards at the top (since the user requested it next to receipt)
const scratchSectionRegex = /{\/\* Scratch Rewards Section \*\/}[\s\S]*?}\)}/;
content = content.replace(scratchSectionRegex, '');


// 3. Compact UI + Timeline + Scratch inside the Booking card map
// Find the booking card rendering block
const oldCardRegex = /<div\s+key={booking\._id}\s+className="group bg-white[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*\)\)}/i;

const newCard = `<div
                    key={booking._id}
                    className="group bg-card rounded-[2rem] p-5 md:p-6 border-2 border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="flex flex-col gap-4">
                      {/* Top Row: Pill & 3-Column Stripe Inline */}
                      <div className="flex flex-col xl:flex-row xl:items-center gap-4">
                        {/* ID & Status */}
                        <div className="flex flex-col items-center bg-primary/5 text-primary px-5 py-3 rounded-3xl border border-primary/20 text-center xl:w-48 shrink-0">
                          <div className="text-xs">
                            ID: <span className="font-bold tracking-wide">{booking.bookingId.slice(-6).toUpperCase()}</span>
                          </div>
                          <div className="text-[10px] opacity-80 mt-1 font-medium uppercase tracking-widest flex items-center gap-1.5">
                            <div className={\`w-1.5 h-1.5 rounded-full \${getStatusColor(booking.status).split(' ')[0].replace('bg-', 'bg-').replace('100', '500')}\`}></div>
                            {booking.status}
                          </div>
                        </div>
                        
                        {/* 3-Column Metric Stripe */}
                        <div className="flex-1 bg-muted/30 rounded-3xl p-3 flex items-center justify-between text-center border border-border/50">
                          <div className="flex flex-col items-center flex-1">
                            <Car className="text-blue-500 w-4 h-4 mb-1" />
                            <span className="font-bold text-foreground text-xs">{booking.carType}</span>
                          </div>
                          <div className="w-px h-8 bg-border"></div>
                          <div className="flex flex-col items-center flex-1">
                            <Calendar className="text-indigo-500 w-4 h-4 mb-1" />
                            <span className="font-bold text-foreground text-xs">{formatBookingDate(booking.pickupDateTime)}</span>
                          </div>
                          <div className="w-px h-8 bg-border"></div>
                          <div className="flex flex-col items-center flex-1">
                            <Wallet className="text-emerald-500 w-4 h-4 mb-1" />
                            <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs text-nowrap">₹{booking.totalPrice.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Row: Timeline + Actions (Compact) */}
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-2">
                        
                        {/* Compact Horizontal Timeline Trace */}
                        <div className="flex-1 flex items-center gap-3 bg-muted/20 p-3 rounded-2xl border border-border/40 text-xs overflow-hidden">
                          <div className="flex flex-col items-center shrink-0">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            <div className="w-0.5 h-3 bg-border my-0.5"></div>
                            <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                          </div>
                          <div className="flex flex-col justify-between h-full w-full min-w-0">
                            <p className="truncate font-medium text-muted-foreground">{booking.pickupLocation.address}</p>
                            <div className="h-3"></div>
                            <p className="truncate font-medium text-muted-foreground">{booking.destinationLocation.address}</p>
                          </div>
                        </div>

                        {/* Actions & Scratch */}
                        <div className="flex items-center gap-2 shrink-0">
                           <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="secondary" size="sm" className="rounded-xl h-10 px-4 bg-amber-100 hover:bg-amber-200 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 dark:hover:bg-amber-900/50 shadow-sm border border-amber-200 dark:border-amber-900/50 group">
                                <Gift className="w-4 h-4 mr-1.5 group-hover:scale-110 transition-transform" /> Scratch
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md bg-card">
                              <DialogHeader>
                                <DialogTitle>Your Rewards</DialogTitle>
                              </DialogHeader>
                              <div className="py-4">
                                <ScratchRewardsList userId={(session.user as any).id || (session.user as any)._id} />
                              </div>
                            </DialogContent>
                          </Dialog>

                          <Button variant="outline" size="sm" onClick={() => handleViewReceipt(booking)} className="rounded-xl h-10 px-4 border-border shadow-sm">
                            <Download className="w-4 h-4 mr-1.5 text-slate-500" /> Receipt
                          </Button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>`;

content = content.replace(oldCardRegex, newCard);

fs.writeFileSync(path, content, 'utf8');
console.log('Fixed User Dashboard UI');
