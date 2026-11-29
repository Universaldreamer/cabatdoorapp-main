"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Plus, Trash2, Edit, Gift, Loader2, Zap, Hourglass } from "lucide-react";

interface ScratchReward {
    _id: string;
    title: string;
    description: string;
    probability: number;
    expiryDays: number;
    isEnabled: boolean;
    rewardItems: { itemName: string; quantity: number }[];
}

export default function ScratchRewardManagement() {
    const [rewards, setRewards] = useState<ScratchReward[]>([]);
    const [loading, setLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [rewardToDelete, setRewardToDelete] = useState<string | null>(null);
    const [editingReward, setEditingReward] = useState<ScratchReward | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        probability: 10,
        expiryDays: 30,
        isEnabled: true,
        rewardItems: [{ itemName: "", quantity: 1 }],
    });

    useEffect(() => {
        fetchRewards();
    }, []);

    const fetchRewards = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/scratch-rewards");
            const data = await res.json();
            if (data.success) {
                setRewards(data.data);
            }
        } catch (error: any) {
            toast.error("Failed to load rewards");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.rewardItems[0].itemName) {
            toast.error("Please fill in the required fields");
            return;
        }

        try {
            const url = "/api/admin/scratch-rewards";
            const method = editingReward ? "PUT" : "POST";
            const body = editingReward ? { ...formData, _id: editingReward._id } : formData;

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });
            const data = await res.json();

            if (data.success) {
                toast.success(editingReward ? "Reward synchronized" : "Reward minted successfully");
                fetchRewards();
                setIsDialogOpen(false);
                resetForm();
            } else {
                toast.error(data.error || "Operation failed");
            }
        } catch (error: any) {
            toast.error("Something went wrong");
        }
    };

    const handleDeleteClick = (id: string) => {
        setRewardToDelete(id);
        setDeleteDialogOpen(true);
    };

    const confirmDelete = async () => {
        if (!rewardToDelete) return;
        try {
            const res = await fetch(`/api/admin/scratch-rewards?id=${rewardToDelete}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
                toast.success("Reward vaporized");
                fetchRewards();
            }
        } catch (error: any) {
            toast.error("Failed to delete");
        } finally {
            setDeleteDialogOpen(false);
            setRewardToDelete(null);
        }
    };

    const resetForm = () => {
        setFormData({
            title: "",
            description: "",
            probability: 10,
            expiryDays: 30,
            isEnabled: true,
            rewardItems: [{ itemName: "", quantity: 1 }],
        });
        setEditingReward(null);
    };

    const openEdit = (reward: ScratchReward) => {
        setEditingReward(reward);
        setFormData({
            title: reward.title,
            description: reward.description,
            probability: reward.probability,
            expiryDays: reward.expiryDays,
            isEnabled: reward.isEnabled,
            rewardItems: reward.rewardItems.length ? reward.rewardItems : [{ itemName: "", quantity: 1 }],
        });
        setIsDialogOpen(true);
    };

    if (loading && rewards.length === 0) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center bg-card p-6 rounded-[2rem] border shadow-sm">
                <div>
                    <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
                        Scratch & Win
                        <Gift className="w-5 h-5 text-pink-500" />
                    </h2>
                    <p className="text-sm text-muted-foreground font-medium">Gamify the user experience with scratchable surprises.</p>
                </div>
                <Button onClick={() => { resetForm(); setIsDialogOpen(true); }} className="rounded-2xl h-11 px-6 font-black uppercase text-[0.625rem] tracking-widest gap-2">
                    <Plus className="w-4 h-4" /> Add Reward
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rewards.map((reward) => (
                    <Card key={reward._id} className={`group relative overflow-hidden rounded-[2.5rem] border-2 transition-all duration-500 hover:shadow-xl hover:border-primary/20 ${!reward.isEnabled ? "opacity-60 grayscale-[0.5]" : ""}`}>
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-xl font-black tracking-tight">{reward.title}</CardTitle>
                                <div className={`px-2 py-0.5 rounded-full text-[0.5rem] font-black uppercase tracking-widest ${reward.isEnabled ? 'bg-emerald-500/10 text-emerald-600' : 'bg-muted text-muted-foreground'}`}>
                                    {reward.isEnabled ? 'Live' : 'Paused'}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-xs text-muted-foreground font-medium min-h-[2rem]">{reward.description}</p>
                            
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-muted/30 p-3 rounded-2xl border border-border/40 space-y-1">
                                    <div className="flex items-center gap-1.5 text-muted-foreground opacity-60">
                                        <Zap className="w-2.5 h-2.5" />
                                        <span className="text-[0.5rem] font-black uppercase tracking-widest">Chance</span>
                                    </div>
                                    <p className="text-sm font-black">{reward.probability}%</p>
                                </div>
                                <div className="bg-muted/30 p-3 rounded-2xl border border-border/40 space-y-1">
                                    <div className="flex items-center gap-1.5 text-muted-foreground opacity-60">
                                        <Hourglass className="w-2.5 h-2.5" />
                                        <span className="text-[0.5rem] font-black uppercase tracking-widest">Expiry</span>
                                    </div>
                                    <p className="text-sm font-black">{reward.expiryDays} Days</p>
                                </div>
                            </div>

                            <div className="p-3 bg-primary/5 rounded-2xl border border-primary/10">
                                <span className="text-[0.5rem] font-black uppercase tracking-widest text-primary/60 block mb-1">Reward Pool</span>
                                <p className="text-xs font-bold truncate">
                                    {reward.rewardItems.map(i => `${i.quantity}x ${i.itemName}`).join(", ") || "No items configured"}
                                </p>
                            </div>

                            <div className="mt-4 flex gap-2">
                                <Button variant="secondary" className="flex-1 rounded-xl h-9 text-[0.625rem] font-black uppercase tracking-widest" onClick={() => openEdit(reward)}>
                                    <Edit className="w-3.5 h-3.5 mr-2" /> Edit
                                </Button>
                                <Button variant="ghost" className="rounded-xl h-9 w-9 bg-muted/50 hover:bg-red-50 hover:text-red-600" onClick={() => handleDeleteClick(reward._id)}>
                                    <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {rewards.length === 0 && !loading && (
                    <div className="col-span-full py-20 bg-muted/20 rounded-[3rem] border-2 border-dashed flex flex-col items-center">
                        <Gift className="w-12 h-12 text-muted-foreground/20 mb-4" />
                        <p className="text-muted-foreground font-black uppercase tracking-widest text-sm text-center">Reward Vault Empty</p>
                    </div>
                )}
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="rounded-[2.5rem] p-8 max-w-lg border-none shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-black">{editingReward ? "Tweak Reward" : "Forge New Reward"}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                        <div className="space-y-1.5">
                            <Label className="text-[0.625rem] font-black uppercase tracking-widest text-muted-foreground ml-1">Reward Title</Label>
                            <Input value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="rounded-2xl h-12 bg-muted/50 border-none" placeholder="e.g. Mystery Beverage" />
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-[0.625rem] font-black uppercase tracking-widest text-muted-foreground ml-1">Winning Description</Label>
                            <Input value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="rounded-2xl h-12 bg-muted/50 border-none" placeholder="e.g. Congratulations! You won a free soda." />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label className="text-[0.625rem] font-black uppercase tracking-widest text-muted-foreground ml-1">Win Probability (%)</Label>
                                <Input type="number" value={formData.probability} onChange={e => setFormData({ ...formData, probability: parseFloat(e.target.value) })} className="rounded-2xl h-12 bg-muted/50 border-none" />
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-[0.625rem] font-black uppercase tracking-widest text-muted-foreground ml-1">Days Until Expiry</Label>
                                <Input type="number" value={formData.expiryDays} onChange={e => setFormData({ ...formData, expiryDays: parseInt(e.target.value) })} className="rounded-2xl h-12 bg-muted/50 border-none" />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-[0.625rem] font-black uppercase tracking-widest text-muted-foreground ml-1">Asset Name</Label>
                            <Input
                                value={formData.rewardItems[0].itemName}
                                onChange={e => setFormData({
                                    ...formData,
                                    rewardItems: [{ ...formData.rewardItems[0], itemName: e.target.value }]
                                })}
                                className="rounded-2xl h-12 bg-muted/50 border-none"
                                placeholder="e.g. Coca Cola Can 300ml"
                            />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border">
                            <Label htmlFor="enabled-switch" className="text-sm font-bold">Live Status</Label>
                            <div className="flex items-center gap-3">
                                <span className="text-[0.625rem] font-black uppercase tracking-tighter opacity-60">{formData.isEnabled ? 'In Rotation' : 'Paused'}</span>
                                <Switch
                                    id="enabled-switch"
                                    checked={formData.isEnabled}
                                    onCheckedChange={checked => setFormData({ ...formData, isEnabled: checked })}
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter className="pt-6 gap-3">
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem] flex-1">Backtrack</Button>
                        <Button onClick={handleSubmit} className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem] flex-1">Release Reward</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent className="rounded-[2.5rem] p-8 border-none shadow-2xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-2xl font-black">Annihilate Reward?</AlertDialogTitle>
                        <AlertDialogDescription className="text-base font-medium opacity-70">
                            This will permanently remove the reward from circulation. Existing unclaimed scratch cards may be affected.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="pt-4 gap-3">
                        <AlertDialogCancel className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem]">Mercy</AlertDialogCancel>
                        <AlertDialogAction 
                            onClick={confirmDelete}
                            className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem] bg-red-600 hover:bg-red-700 shadow-xl shadow-red-900/20"
                        >
                            Yes, Vaporize
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
