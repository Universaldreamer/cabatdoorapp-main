const fs = require('fs');
const path = require('path');

const filePath = path.join('app', 'admin', 'page.tsx');
const content = fs.readFileSync(filePath, 'utf8');

const updatedBookingsMap = `                {bookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="group bg-white dark:bg-card/40 rounded-[2rem] p-6 border-2 border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="flex flex-col gap-5 items-center">
                      {/* Top Status and ID Pill */}
                      <div className="w-full sm:w-auto flex flex-col items-center bg-primary/5 text-primary px-6 py-2.5 rounded-full border border-primary/20 text-center">
                        <div className="text-sm">
                          Booking ID: <span className="font-bold tracking-wide">{booking.bookingId}</span>
                        </div>
                        <div className="text-[11px] opacity-80 mt-1 font-medium uppercase tracking-widest flex justify-center items-center gap-1.5">
                          <div className={\`w-1.5 h-1.5 rounded-full \${
                            booking.status === 'completed' ? 'bg-green-500' :
                            booking.status === 'confirmed' ? 'bg-blue-500' :
                            booking.status === 'cancelled' ? 'bg-red-500' : 'bg-yellow-500'
                          }\`}></div>
                          {booking.status}
                        </div>
                      </div>

                      {/* Header with User Info */}
                      <div className="w-full flex items-center gap-3 bg-muted/20 p-3 rounded-2xl border border-border/50">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold shadow-sm">
                          {booking.userName.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground text-sm">{booking.userName}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {booking.userPhone}</span>
                            <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {booking.userEmail}</span>
                          </div>
                        </div>
                      </div>

                      {/* 3-Column Metric Stripe */}
                      <div className="w-full bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-5 shadow-inner border border-slate-200/60 dark:border-slate-800 flex flex-row items-center justify-between text-center">
                        <div className="flex flex-col items-center flex-1 px-2">
                          <div className="bg-white dark:bg-slate-800 p-2.5 rounded-xl shadow-sm mb-2">
                            <Car className="text-blue-500 w-5 h-5" />
                          </div>
                          <span className="font-bold text-foreground text-sm line-clamp-1">{booking.carType}</span>
                          <span className="text-[10px] text-muted-foreground mt-0.5 tracking-wide uppercase font-medium">{booking.distance} KM</span>
                        </div>
                        
                        <div className="w-px h-10 bg-slate-200 dark:bg-slate-800 block"></div>

                        <div className="flex flex-col items-center flex-1 px-2">
                          <div className="bg-white dark:bg-slate-800 p-2.5 rounded-xl shadow-sm mb-2">
                            <Calendar className="text-indigo-500 w-5 h-5" />
                          </div>
                          <span className="font-bold text-foreground text-sm line-clamp-1">{formatBookingDate(booking.pickupDateTime)}</span>
                          <span className="text-[10px] text-muted-foreground mt-0.5 tracking-wide uppercase font-medium">{formatBookingTime(booking.pickupDateTime)}</span>
                        </div>

                        <div className="w-px h-10 bg-slate-200 dark:bg-slate-800 block"></div>

                        <div className="flex flex-col items-center flex-1 px-2">
                          <div className="bg-white dark:bg-slate-800 p-2.5 rounded-xl shadow-sm mb-2">
                            <Wallet className="text-emerald-500 w-5 h-5" />
                          </div>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm md:text-base">₹{booking.totalPrice.toLocaleString()}</span>
                          <span className="text-[10px] text-muted-foreground mt-0.5 tracking-wide uppercase font-medium">Total</span>
                        </div>
                      </div>

                      {/* Route Map & Driver Allocation Grid */}
                      <div className="w-full grid md:grid-cols-[1fr,260px] gap-4">
                        {/* Route Context */}
                        <div className="bg-muted/30 rounded-2xl p-4 flex flex-col justify-center gap-4 text-sm border border-border/50">
                          <div className="flex items-start gap-3 w-full">
                              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0 mt-1 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                              <div>
                                  <p className="text-[10px] text-muted-foreground font-medium uppercase mb-0.5">Pickup</p>
                                  <p className="font-medium text-foreground text-xs md:text-sm line-clamp-2">{booking.pickupLocation.address}</p>
                              </div>
                          </div>
                          <div className="w-px h-4 bg-border ml-1.5 -my-2 opacity-50"></div>
                          <div className="flex items-start gap-3 w-full">
                              <div className="w-2.5 h-2.5 rounded-full bg-rose-500 flex-shrink-0 mt-1 shadow-[0_0_8px_rgba(244,63,94,0.5)]"></div>
                              <div>
                                  <p className="text-[10px] text-muted-foreground font-medium uppercase mb-0.5">Drop</p>
                                  <p className="font-medium text-foreground text-xs md:text-sm line-clamp-2">{booking.destinationLocation.address}</p>
                              </div>
                          </div>
                        </div>

                        {/* Driver Section */}
                        <div className="bg-indigo-50/40 dark:bg-indigo-950/20 rounded-2xl p-4 border border-indigo-100/60 dark:border-indigo-900/50 flex flex-col justify-center">
                          {booking.driverName ? (
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">Pilot Assigned</p>
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                              </div>
                              <div className="flex items-center gap-3 bg-white dark:bg-card p-2 rounded-xl shadow-sm border border-border/50">
                                <div className="h-8 w-8 bg-indigo-50 dark:bg-indigo-900 rounded-lg flex items-center justify-center shrink-0">
                                  <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <div className="overflow-hidden">
                                  <p className="font-bold text-sm text-foreground truncate">{booking.driverName}</p>
                                  <p className="text-[10px] font-medium text-muted-foreground truncate">{booking.vehicleModel} • {booking.vehicleNumber}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-8 text-[10px] w-full rounded-lg bg-white/50 dark:bg-card/50 hover:bg-white"
                                >
                                  <Phone className="w-3 h-3 mr-1.5 text-indigo-500" /> {booking.driverPhone}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 shrink-0 rounded-lg bg-white/50 dark:bg-card/50"
                                  onClick={() => { setSelectedBooking(booking); handleUnassignDriver(); }}
                                >
                                  <X className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="text-center py-2 flex flex-col justify-center h-full">
                              <div className="mx-auto w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center mb-2">
                                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 animate-pulse" />
                              </div>
                              <p className="text-xs text-muted-foreground font-medium mb-3">Pending Allocation</p>
                              <Button
                                size="sm"
                                onClick={() => handleAssignDriver(booking)}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20 text-xs h-9 rounded-xl"
                              >
                                <User className="w-3.5 h-3.5 mr-1.5" />
                                Assign Pilot
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bottom Row: Actions */}
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 w-full pt-1">
                        {booking.status === 'confirmed' && (
                          <Button size="sm" onClick={() => handleCompleteRide(booking)} className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-9 text-xs shadow-sm">
                            <CheckCircle className="w-3.5 h-3.5 mr-1.5" /> Complete Ride
                          </Button>
                        )}
                        <Button variant="outline" size="sm" onClick={() => handleViewReceipt(booking)} className="rounded-xl h-9 text-xs border-slate-200">
                          <FileText className="w-3.5 h-3.5 mr-1.5 text-slate-500" /> Receipt
                        </Button>
                        {booking.status === 'completed' && (
                          <Button variant="outline" size="sm" onClick={() => handleViewCompletedRideInvoice(booking)} className="rounded-xl h-9 text-xs border-slate-200">
                            <FileText className="w-3.5 h-3.5 mr-1.5 text-slate-500" /> Invoice
                          </Button>
                        )}
                        <div className="flex-1 hidden sm:block"></div>
                        <Button variant="ghost" size="sm" onClick={() => handleEditBooking(booking)} className="rounded-xl h-9 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100">
                          <Edit className="w-3.5 h-3.5 mr-1.5" /> Edit
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(booking)} className="text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30 rounded-xl h-9 text-xs">
                          <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>`;

const searchStart = '{bookings.map((booking) => (';
const searchEnd = '</TabsContent>';

const startIndex = content.indexOf(searchStart);
const endIndex = content.indexOf(searchEnd, startIndex) + searchEnd.length;

if (startIndex !== -1 && endIndex !== -1) {
  // Go back to find the actual start tag before the map to replace everything accurately
  const actualStart = content.lastIndexOf('{bookings.map', startIndex);
  const newContent = content.substring(0, actualStart) + updatedBookingsMap + '\n\n' + content.substring(endIndex);
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log('Successfully replaced admin layout.');
} else {
  console.log('Failed to find start/end bounds.');
}
