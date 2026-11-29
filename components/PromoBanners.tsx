import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Gift, ShieldCheck, Zap, Award, Coins } from 'lucide-react';

const PromoBanners = () => {
  return (
    <div className="space-y-6">
      {/* 100% Money Back Guarantee - NOW PRIMARY */}
      <Card className="overflow-hidden border-2 border-primary bg-[#1a237e] dark:bg-[#0d1225] text-white shadow-xl relative group">
        <div className="absolute top-0 right-0 p-10 -mr-10 -mt-10 bg-primary/10 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-700"></div>
        <CardContent className="p-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex items-center justify-center p-5 bg-white/10 rounded-[2rem] border border-white/20 shadow-2xl group-hover:rotate-6 transition-transform">
               <ShieldCheck className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-3 mb-3">
                 <span className="bg-primary text-secondary font-black text-[0.625rem] px-3 py-1 rounded-full uppercase tracking-[0.2em]">Certified Reliable</span>
                 <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">100% Money Back Guarantee</h3>
              </div>
              <p className="text-blue-100 text-base md:text-lg font-medium italic leading-relaxed opacity-90 max-w-2xl">
                "We respect your time. If we miss your pickup for a flight or a significant delay occurs due to our end, we'll provide a 100% refund of your booking amount — no questions asked."
              </p>
            </div>
            <div className="flex items-center gap-6 border-l border-white/10 pl-8 hidden lg:flex">
               <div className="text-center">
                  <p className="text-3xl font-black text-primary tracking-tighter">24/7</p>
                  <p className="text-[0.625rem] uppercase font-bold text-blue-100/60 tracking-widest">Global Support</p>
               </div>
               <div className="text-center">
                  <p className="text-3xl font-black text-primary tracking-tighter">100%</p>
                  <p className="text-[0.625rem] uppercase font-bold text-blue-100/60 tracking-widest">On-Time Flow</p>
               </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Trust Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {[
           { icon: <Zap className="text-yellow-500" />, label: 'Fast Booking' },
           { icon: <ShieldCheck className="text-blue-500" />, label: 'Safe Rides' },
           { icon: <Award className="text-purple-500" />, label: 'Verified Drivers' },
           { icon: <Coins className="text-green-500" />, label: 'Cashback' }
         ].map((item, idx) => (
           <div key={idx} className="flex items-center gap-2 p-3 bg-card border rounded-xl hover-lift">
              {item.icon}
              <span className="text-xs font-semibold">{item.label}</span>
           </div>
         ))}
      </div>
    </div>
  );
};

export default PromoBanners;
