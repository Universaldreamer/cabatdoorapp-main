"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
import { Plus, Edit, Trash2, Tag, Calendar, Loader2, Sparkles } from "lucide-react";
import api from "@/lib/api";

interface Offer {
  _id: string;
  title: string;
  description: string;
  discountPercentage: number;
  code: string;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface ApiResponse {
  success: boolean;
  data?: any;
  error?: string;
}

const OfferManagement = () => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [offerToDelete, setOfferToDelete] = useState<string | null>(null);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    discountPercentage: "",
    code: "",
    validFrom: "",
    validUntil: "",
    isActive: true,
  });

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const result: ApiResponse = await api.get('/offers');
      if (!result.success) throw new Error(result.error || 'Failed to fetch offers');
      setOffers(result.data || []);
    } catch (error: any) {
      console.error("Error fetching offers:", error);
      toast.error(error.message || "Error loading offers");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const offerData = {
        title: formData.title,
        description: formData.description,
        discountPercentage: parseInt(formData.discountPercentage),
        code: formData.code.toUpperCase(),
        validFrom: formData.validFrom,
        validUntil: formData.validUntil,
        isActive: formData.isActive,
      };

      let result: ApiResponse;
      if (editingOffer) {
        result = await api.put(`/offers/${editingOffer._id}`, offerData);
        if (!result.success) throw new Error(result.error || 'Failed to update offer');
        toast.success("Offer synchronized successfully");
      } else {
        result = await api.post('/offers', offerData);
        if (!result.success) throw new Error(result.error || 'Failed to create offer');
        toast.success("Offer published successfully");
      }

      setDialogOpen(false);
      resetForm();
      fetchOffers();
    } catch (error: any) {
      toast.error(error.message || "Error saving offer");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (offer: Offer) => {
    setEditingOffer(offer);
    setFormData({
      title: offer.title,
      description: offer.description,
      discountPercentage: offer.discountPercentage.toString(),
      code: offer.code,
      validFrom: offer.validFrom.split("T")[0],
      validUntil: offer.validUntil.split("T")[0],
      isActive: offer.isActive,
    });
    setDialogOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setOfferToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!offerToDelete) return;
    try {
      const result: ApiResponse = await api.delete(`/offers/${offerToDelete}`);
      if (!result.success) throw new Error(result.error || 'Failed to delete offer');
      toast.success("Offer removed successfully");
      fetchOffers();
    } catch (error: any) {
      toast.error(error.message || "Error deleting offer");
    } finally {
      setDeleteDialogOpen(false);
      setOfferToDelete(null);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      discountPercentage: "",
      code: "",
      validFrom: "",
      validUntil: "",
      isActive: true,
    });
    setEditingOffer(null);
  };

  if (loading && offers.length === 0) {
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
             Promotions & Offers
             <Sparkles className="w-5 h-5 text-amber-500" />
           </h2>
           <p className="text-sm text-muted-foreground font-medium">Create and manage viral discount campaigns.</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="rounded-2xl h-11 px-6 font-black uppercase text-[0.625rem] tracking-widest gap-2">
              <Plus className="h-4 w-4" />
              New Campaign
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-[2.5rem] p-8 max-w-2xl border-none shadow-2xl overflow-y-auto max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black">
                {editingOffer ? "Refine Campaign" : "Draft New Offer"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Campaign Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="rounded-2xl h-12 bg-muted/50 border-none"
                  placeholder="e.g. Summer Vacation Blast"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Promotional Text</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="rounded-2xl bg-muted/50 border-none min-h-[6.25rem]"
                  placeholder="What makes this offer special?"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="discount" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Discount (%)</Label>
                  <Input
                    id="discount"
                    type="number"
                    min="1"
                    max="100"
                    value={formData.discountPercentage}
                    onChange={(e) => setFormData({ ...formData, discountPercentage: e.target.value })}
                    className="rounded-2xl h-12 bg-muted/50 border-none"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="code" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Promo Code</Label>
                  <Input
                    id="code"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="rounded-2xl h-12 bg-muted/50 border-none font-mono font-bold"
                    placeholder="SUMMER50"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="validFrom" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Start Date</Label>
                  <Input
                    id="validFrom"
                    type="date"
                    value={formData.validFrom}
                    onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                    className="rounded-2xl h-12 bg-muted/50 border-none"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="validUntil" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Expiry Date</Label>
                  <Input
                    id="validUntil"
                    type="date"
                    value={formData.validUntil}
                    onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                    className="rounded-2xl h-12 bg-muted/50 border-none"
                    required
                  />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border">
                <Label htmlFor="isActive" className="text-sm font-bold">Campaign Visibility</Label>
                <div className="flex items-center gap-3">
                   <span className="text-[0.625rem] font-black uppercase tracking-tighter opacity-60">{formData.isActive ? 'Active' : 'Draft'}</span>
                   <Switch
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-12 rounded-2xl font-black uppercase tracking-widest text-xs" disabled={loading}>
                {editingOffer ? "Synchronize Changes" : "Launch Campaign"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {offers.map((offer) => (
          <Card key={offer._id} className={`group relative overflow-hidden rounded-[2.5rem] border-2 transition-all duration-500 hover:shadow-xl hover:border-primary/20 ${!offer.isActive ? "opacity-60 grayscale-[0.5]" : ""}`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
            <CardHeader className="pb-4">
              <CardTitle className="flex justify-between items-start">
                <div className="space-y-1.5">
                  <div className="text-xl font-black tracking-tight">{offer.title}</div>
                  <div className="flex items-center gap-2">
                    <span className="text-[0.625rem] font-mono font-black bg-primary/10 text-primary px-3 py-1 rounded-full uppercase tracking-widest border border-primary/20">
                      {offer.code}
                    </span>
                    {!offer.isActive && (
                      <span className="text-[0.5625rem] font-black uppercase tracking-widest bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                        Draft
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-xl h-9 w-9 bg-muted/50 hover:bg-muted"
                    onClick={() => handleEdit(offer)}
                  >
                    <Edit className="h-4 w-4 text-indigo-600" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-xl h-9 w-9 bg-muted/50 hover:bg-muted"
                    onClick={() => handleDeleteClick(offer._id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">{offer.description}</p>
              
              <div className="flex items-end justify-between">
                <div className="space-y-1">
                   <div className="text-[0.5625rem] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                      <Tag className="w-3 h-3" />
                      Benefit
                   </div>
                   <div className="text-4xl font-black text-secondary tracking-tighter">
                    {offer.discountPercentage}<span className="text-xl ml-1">% OFF</span>
                   </div>
                </div>

                <div className="bg-muted/30 px-5 py-4 rounded-[1.5rem] border border-border/40 space-y-1.5">
                   <div className="text-[0.5625rem] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      Validity Window
                   </div>
                   <div className="text-[0.625rem] font-bold tracking-tight">
                    {new Date(offer.validFrom).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} 
                    <span className="mx-2 opacity-30">—</span>
                    {new Date(offer.validUntil).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-[2.5rem] p-8 border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black">Terminate Campaign?</AlertDialogTitle>
            <AlertDialogDescription className="text-base font-medium opacity-70">
              Are you sure you want to delete this offer? This will permanently disable the promo code and cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-4 gap-3">
            <AlertDialogCancel className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem]">Abandon</AlertDialogCancel>
            <AlertDialogAction 
                onClick={confirmDelete}
                className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem] bg-red-600 hover:bg-red-700 shadow-xl shadow-red-900/20"
            >
                Yes, Delete Offer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {offers.length === 0 && !loading && (
        <div className="text-center py-20 bg-muted/20 rounded-[3rem] border-2 border-dashed">
          <p className="text-muted-foreground font-black uppercase tracking-widest text-sm">No Active Campaigns</p>
        </div>
      )}
    </div>
  );
};

export default OfferManagement;