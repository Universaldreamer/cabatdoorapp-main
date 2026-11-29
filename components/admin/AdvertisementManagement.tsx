"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { Plus, Pencil, Trash2, Eye, EyeOff, Layout, ExternalLink, Loader2 } from "lucide-react";
import api from "@/lib/api";

interface Advertisement {
  _id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  position: 'top' | 'bottom' | 'sidebar' | 'banner';
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse {
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
}

const AdvertisementManagement = () => {
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [adToDelete, setAdToDelete] = useState<string | null>(null);
  const [editingAd, setEditingAd] = useState<Advertisement | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    link: "",
    position: "top" as 'top' | 'bottom' | 'sidebar' | 'banner',
    isActive: true,
    order: 0,
  });

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    try {
      const result: ApiResponse = await api.get('/advertisements?sortBy=order&sortOrder=asc');
      if (!result.success) throw new Error(result.error || 'Failed to fetch advertisements');
      setAds(result.data || []);
    } catch (error: any) {
      console.error("Error fetching ads:", error);
      toast.error(error.message || "Failed to load advertisements");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const adData = {
        ...formData,
        order: parseInt(formData.order.toString()),
      };

      let result: ApiResponse;
      if (editingAd) {
        result = await api.put(`/advertisements/${editingAd._id}`, adData);
        if (!result.success) throw new Error(result.error || 'Failed to update advertisement');
        toast.success(result.message || "Advertisement updated successfully");
      } else {
        result = await api.post('/advertisements', adData);
        if (!result.success) throw new Error(result.error || 'Failed to create advertisement');
        toast.success(result.message || "Advertisement published successfully");
      }

      setIsDialogOpen(false);
      resetForm();
      fetchAds();
    } catch (error: any) {
      toast.error(error.message || "Failed to save advertisement");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (id: string) => {
    setAdToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!adToDelete) return;
    try {
      const result: ApiResponse = await api.delete(`/advertisements/${adToDelete}`);
      if (!result.success) throw new Error(result.error || 'Failed to delete advertisement');
      toast.success(result.message || "Advertisement removed successfully");
      fetchAds();
    } catch (error: any) {
      toast.error(error.message || "Failed to delete advertisement");
    } finally {
      setDeleteDialogOpen(false);
      setAdToDelete(null);
    }
  };

  const handleEdit = (ad: Advertisement) => {
    setEditingAd(ad);
    setFormData({
      title: ad.title,
      description: ad.description,
      image: ad.image,
      link: ad.link,
      position: ad.position,
      isActive: ad.isActive,
      order: ad.order,
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setEditingAd(null);
    setFormData({
      title: "",
      description: "",
      image: "",
      link: "",
      position: "top",
      isActive: true,
      order: 0,
    });
  };

  const toggleAdStatus = async (ad: Advertisement) => {
    try {
      const result: ApiResponse = await api.put(`/advertisements/${ad._id}`, {
        isActive: !ad.isActive
      });
      if (!result.success) throw new Error(result.error || 'Failed to update status');
      toast.success(`Ad ${!ad.isActive ? 'activated' : 'deactivated'}`);
      fetchAds();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  if (loading && ads.length === 0) {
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
             Ad Inventory
             <Layout className="w-5 h-5 text-indigo-500" />
           </h2>
           <p className="text-sm text-muted-foreground font-medium">Control promotional banners across the platform.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl h-11 px-6 font-black uppercase text-[0.625rem] tracking-widest gap-2">
              <Plus className="h-4 w-4" />
              New Placement
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-[2.5rem] p-8 max-w-2xl border-none shadow-2xl overflow-y-auto max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black">
                {editingAd ? "Refine Placement" : "Create New Ad"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Ad Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="rounded-2xl h-12 bg-muted/50 border-none"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Internal Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="rounded-2xl bg-muted/50 border-none"
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="image" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Image URL *</Label>
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="rounded-2xl h-12 bg-muted/50 border-none"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="link" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Destination URL</Label>
                  <Input
                    id="link"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    className="rounded-2xl h-12 bg-muted/50 border-none"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="position" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Placement Position *</Label>
                  <Select
                    value={formData.position}
                    onValueChange={(value: 'top' | 'bottom' | 'sidebar' | 'banner') => 
                      setFormData({ ...formData, position: value })
                    }
                  >
                    <SelectTrigger className="rounded-2xl h-12 bg-muted/50 border-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      <SelectItem value="top">Top Header</SelectItem>
                      <SelectItem value="bottom">Bottom Footer</SelectItem>
                      <SelectItem value="sidebar">Sidebar Widget</SelectItem>
                      <SelectItem value="banner">Inline Banner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="order" className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Display Priority</Label>
                  <Input
                    id="order"
                    type="number"
                    min="0"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                    className="rounded-2xl h-12 bg-muted/50 border-none"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border">
                <Label htmlFor="isActive" className="text-sm font-bold">Visibility Status</Label>
                <div className="flex items-center gap-3">
                   <span className="text-[0.625rem] font-black uppercase tracking-tighter opacity-60">{formData.isActive ? 'Visible' : 'Hidden'}</span>
                   <Switch
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                  />
                </div>
              </div>
              
              <Button type="submit" className="w-full h-12 rounded-2xl font-black uppercase tracking-widest text-xs" disabled={loading}>
                {editingAd ? "Synchronize Deployment" : "Launch Placement"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-[2.5rem] border bg-card overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b-2">
              <TableHead className="font-black uppercase tracking-widest text-[0.625rem] py-6 px-8">Creative</TableHead>
              <TableHead className="font-black uppercase tracking-widest text-[0.625rem] py-6 px-4">Placement</TableHead>
              <TableHead className="font-black uppercase tracking-widest text-[0.625rem] py-6 px-4 text-center">Priority</TableHead>
              <TableHead className="font-black uppercase tracking-widest text-[0.625rem] py-6 px-4">Status</TableHead>
              <TableHead className="font-black uppercase tracking-widest text-[0.625rem] py-6 px-8 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ads.map((ad) => (
              <TableRow key={ad._id} className={`group hover:bg-muted/30 transition-colors ${!ad.isActive ? "opacity-60 bg-muted/20" : ""}`}>
                <TableCell className="py-6 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-10 rounded-lg overflow-hidden bg-muted border">
                       {ad.image && <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{ad.title}</div>
                      {ad.link && (
                        <a href={ad.link} target="_blank" rel="noreferrer" className="text-[0.625rem] text-primary hover:underline flex items-center gap-1">
                          {new URL(ad.link).hostname} <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-6 px-4">
                  <span className="capitalize px-3 py-1 bg-secondary/10 text-secondary-foreground rounded-full text-[0.625rem] font-black uppercase tracking-widest border border-secondary/20">
                    {ad.position}
                  </span>
                </TableCell>
                <TableCell className="py-6 px-4 text-center font-bold text-sm">#{ad.order}</TableCell>
                <TableCell className="py-6 px-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleAdStatus(ad)}
                    className="h-8 px-3 rounded-full hover:bg-card"
                  >
                    {ad.isActive ? (
                      <Eye className="h-3.5 w-3.5 text-emerald-600 mr-2" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5 text-muted-foreground mr-2" />
                    )}
                    <span className="text-[0.625rem] font-black uppercase tracking-widest">
                      {ad.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </Button>
                </TableCell>
                <TableCell className="py-6 px-8 text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="rounded-xl h-9 w-9 bg-muted hover:bg-white transition-all shadow-sm"
                      onClick={() => handleEdit(ad)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="rounded-xl h-9 w-9 bg-muted hover:bg-white hover:text-red-600 transition-all shadow-sm"
                      onClick={() => handleDeleteClick(ad._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-[2.5rem] p-8 border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black">Teardown Placement?</AlertDialogTitle>
            <AlertDialogDescription className="text-base font-medium opacity-70">
              Are you sure you want to delete this advertisement? This action will remove the banner from all assigned positions immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-4 gap-3">
            <AlertDialogCancel className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem]">Keep Ad</AlertDialogCancel>
            <AlertDialogAction 
                onClick={confirmDelete}
                className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem] bg-red-600 hover:bg-red-700 shadow-xl shadow-red-900/20"
            >
                Confirm Removal
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {ads.length === 0 && !loading && (
        <div className="text-center py-20 bg-muted/20 rounded-[3rem] border-2 border-dashed">
          <p className="text-muted-foreground font-black uppercase tracking-widest text-sm">No Active Placements</p>
        </div>
      )}
    </div>
  );
};

export default AdvertisementManagement;