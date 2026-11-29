"use client";

import { useEffect, useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Gift, Sparkles, Trophy, MousePointer2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

interface ScratchCard {
    _id: string;
    status: 'ASSIGNED' | 'SCRATCHED' | 'REDEEMED' | 'EXPIRED';
    title: string;
    description: string;
    rewardItems: { itemName: string, quantity: number }[];
    scratchedAt?: string;
    expiryDate: string;
}

export default function ScratchRewardsList({ userId }: { userId: string }) {
    const [cards, setCards] = useState<ScratchCard[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCard, setActiveCard] = useState<ScratchCard | null>(null);
    const [isScratched, setIsScratched] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);

    useEffect(() => {
        if (userId) fetchCards();
    }, [userId]);

    const fetchCards = async () => {
        try {
            const res = await fetch(`/api/scratch/my?userId=${userId}&t=${Date.now()}`);
            const data = await res.json();
            if (data.success) {
                setCards(data.data);
            }
        } catch (e) {
            console.error("Failed to fetch rewards", e);
        } finally {
            setLoading(false);
        }
    };

    const handleCardClick = (card: ScratchCard) => {
        setActiveCard(card);
        setIsScratched(card.status !== 'ASSIGNED');
    };

    const initCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        // Set canvas size
        const parent = canvas.parentElement;
        if (parent) {
            canvas.width = parent.clientWidth;
            canvas.height = parent.clientHeight;
        }

        // Fill with scratchable color/pattern
        ctx.fillStyle = '#CBD5E1'; // slate-300
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add some "scratch" texture
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2;
        for (let i = 0; i < 50; i++) {
            ctx.beginPath();
            ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
            ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
            ctx.stroke();
        }

        // Add text instruction
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SCRATCH HERE', canvas.width / 2, canvas.height / 2);
    };

    useEffect(() => {
        if (activeCard && activeCard.status === 'ASSIGNED' && !isScratched) {
            // Wait for dialog animation
            const timer = setTimeout(initCanvas, 300);
            return () => clearTimeout(timer);
        }
    }, [activeCard, isScratched]);

    const getPercentageScratched = () => {
        const canvas = canvasRef.current;
        if (!canvas) return 0;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return 0;

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        let transparentPixels = 0;

        for (let i = 0; i < pixels.length; i += 4) {
            if (pixels[i + 3] < 128) {
                transparentPixels++;
            }
        }

        return (transparentPixels / (pixels.length / 4)) * 100;
    };

    const scratch = (e: any) => {
        if (!isDrawing || isScratched) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();

        let clientX, clientY;
        if (e.touches && e.touches[0]) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = e.clientX;
            clientY = e.clientY;
        }

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fill();

        if (getPercentageScratched() > 40) {
            completeScratch();
        }
    };

    const completeScratch = async () => {
        if (!activeCard || isScratched) return;
        setIsScratched(true);

        try {
            const res = await fetch('/api/scratch/scratch', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cardId: activeCard._id, userId: userId })
            });
            const data = await res.json();

            if (data.success) {
                setCards(cards.map(c => c._id === activeCard._id ? { ...c, status: 'SCRATCHED', scratchedAt: new Date().toISOString() } : c));
                toast.success("Congratulations! Card Scratched!");
            }
        } catch (e) {
            console.error("Failed to update scratch status", e);
        }
    };

    if (loading) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-32 animate-pulse rounded-xl bg-muted"></div>
                ))}
            </div>
        );
    }

    if (cards.length === 0) {
        return (
            <div className="mb-8 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-blue-50 p-8 text-center shadow-sm dark:border-indigo-900 dark:from-indigo-950/50 dark:to-blue-950/40">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-card text-indigo-500 shadow-md">
                    <Gift className="w-8 h-8" />
                </div>
                <h2 className="mb-1 text-xl font-bold text-indigo-900 dark:text-indigo-100">No Scratch Cards Yet</h2>
                <p className="mb-4 text-sm text-indigo-600/70 dark:text-indigo-200/80">Book a ride to earn exclusive rewards!</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 mb-12">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                    <span className="bg-primary/10 p-2 rounded-lg"><Trophy className="w-6 h-6 text-primary" /></span>
                    My Rewards
                </h2>
                <span className="bg-primary/5 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-bold">
                    {cards.filter(c => c.status === 'ASSIGNED').length} Unopened
                </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                    {cards.map(card => (
                        <motion.div
                            key={card._id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Card
                                onClick={() => handleCardClick(card)}
                                className={`cursor-pointer border-2 transition-all relative h-full overflow-hidden ${card.status === 'ASSIGNED'
                                        ? 'border-yellow-400 bg-yellow-50 shadow-yellow-100 shadow-md ring-1 ring-yellow-400/20'
                                        : 'border-border bg-card hover:border-primary/30'
                                    }`}
                            >
                                <CardContent className="p-5 flex flex-col items-center justify-center min-h-[10rem] text-center">
                                    {card.status === 'ASSIGNED' ? (
                                        <div className="space-y-3">
                                            <div className="w-16 h-16 bg-yellow-200 rounded-full flex items-center justify-center mx-auto animate-bounce shadow-inner">
                                                <Sparkles className="w-8 h-8 text-yellow-700" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-yellow-900">Surprise Box</p>
                                                <p className="text-[0.625rem] uppercase font-bold text-yellow-700/60 tracking-wider">Tap to Reveal</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 dark:bg-green-950/40">
                                                <Trophy className="w-6 h-6 text-green-600" />
                                            </div>
                                            <p className="line-clamp-1 text-sm font-bold text-foreground md:text-base">{card.title}</p>
                                            <p className="rounded-full bg-muted px-2 py-1 text-[0.625rem] uppercase tracking-tighter text-muted-foreground">
                                                {card.scratchedAt ? new Date(card.scratchedAt).toLocaleDateString() : 'Claimed'}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                                {card.status === 'ASSIGNED' && (
                                    <div className="absolute top-2 right-2 flex space-x-1">
                                        <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                                    </div>
                                )}
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <Dialog open={!!activeCard} onOpenChange={(o) => { if (!o) { setActiveCard(null); setIsDrawing(false); } }}>
                <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-3xl border-none bg-transparent shadow-none">
                    <div className="bg-gradient-to-b from-indigo-600 to-indigo-800 p-8 text-white relative rounded-3xl">
                        <div className="mb-4 text-center">
                            <h2 className="text-white text-2xl font-black tracking-tight">
                                {isScratched ? "YOU WON! 🎉" : "SCRATCH & WIN"}
                            </h2>
                        </div>

                        {!isScratched ? (
                            <div className="relative group">
                                <div className="absolute inset-0 bg-white/10 rounded-2xl blur-xl group-hover:bg-white/20 transition-all"></div>
                                <div className="relative aspect-square bg-indigo-900/50 rounded-2xl border-4 border-indigo-400 overflow-hidden shadow-2xl">
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                                        <p className="text-indigo-200 text-xs mb-1 uppercase tracking-widest font-bold">Mystery Reward</p>
                                        <h3 className="text-lg font-bold opacity-30">SCRATCH TO DISCOVER</h3>
                                    </div>
                                    <canvas
                                        ref={canvasRef}
                                        onMouseDown={() => setIsDrawing(true)}
                                        onMouseUp={() => setIsDrawing(false)}
                                        onMouseMove={scratch}
                                        onMouseLeave={() => setIsDrawing(false)}
                                        onTouchStart={(e) => { e.preventDefault(); setIsDrawing(true); }}
                                        onTouchEnd={() => setIsDrawing(false)}
                                        onTouchMove={(e) => { e.preventDefault(); scratch(e); }}
                                        className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
                                    />
                                </div>
                                <div className="mt-4 flex items-center justify-center gap-2 text-indigo-300 animate-pulse">
                                    <MousePointer2 className="w-4 h-4" />
                                    <p className="text-[0.625rem] font-medium uppercase tracking-wider">Use your mouse or finger to scratch</p>
                                </div>
                            </div>
                        ) : (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="relative overflow-hidden rounded-2xl bg-card p-6 text-card-foreground shadow-2xl"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <Gift className="w-24 h-24" />
                                </div>

                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4 shadow-sm">
                                        <Trophy className="w-10 h-10 text-green-600" />
                                    </div>
                                    <h3 className="text-2xl font-black mb-2 text-indigo-900">{activeCard?.title}</h3>
                                    <p className="mb-6 text-center text-sm text-muted-foreground">{activeCard?.description}</p>

                                    <div className="w-full space-y-3 rounded-xl border border-border bg-muted/40 p-4">
                                        {activeCard?.rewardItems.map((item, i) => (
                                            <div key={i} className="flex items-center justify-between border-b border-dashed border-border pb-2 last:border-0 last:pb-0">
                                                <span className="font-bold text-foreground">{item.itemName}</span>
                                                <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-black">x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 flex flex-col items-center gap-1">
                                        <p className="text-[0.625rem] font-bold uppercase tracking-widest text-muted-foreground">How to claim</p>
                                        <p className="text-center text-xs font-medium text-muted-foreground">Show this screen to our driver during your ride.</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
