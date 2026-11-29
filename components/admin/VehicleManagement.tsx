"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Plus, Edit, Trash2, Users, Receipt, Car, Loader2 } from "lucide-react";
import api from "@/lib/api";

interface CarType {
  _id: string;
  name: string;
  pricePerKm: number;
  description: string;
  image: string;
  capacity: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse {
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
}

const VehicleManagement = () => {
  const [carTypes, setCarTypes] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [carToDelete, setCarToDelete] = useState<string | null>(null);
  const [editingCarType, setEditingCarType] = useState<CarType | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    pricePerKm: "",
    description: "",
    image: "",
    capacity: "",
    isActive: true,
  });

  useEffect(() => {
    fetchCarTypes();
  }, []);

  const fetchCarTypes = async () => {
    try {
      const result: ApiResponse = await api.get('/car-types?activeOnly=false');
      if (!result.success) throw new Error(result.error || 'Failed to fetch car types');
      setCarTypes(result.data || []);
    } catch (error: any) {
      console.error("Error fetching car types:", error);
      toast.error(error.message || "Error loading vehicles");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const carTypeData = {
        name: formData.name,
        pricePerKm: parseFloat(formData.pricePerKm),
        description: formData.description,
        image: formData.image,
        capacity: parseInt(formData.capacity),
        isActive: formData.isActive,
      };

      let result: ApiResponse;
      if (editingCarType) {
        result = await api.put(`/car-types/${editingCarType._id}`, carTypeData);
        if (!result.success) throw new Error(result.error || 'Failed to update car type');
        toast.success(result.message || "Vehicle updated successfully");
      } else {
        result = await api.post('/car-types', carTypeData);
        if (!result.success) throw new Error(result.error || 'Failed to create car type');
        toast.success(result.message || "Vehicle added successfully");
      }

      setDialogOpen(false);
      resetForm();
      fetchCarTypes();
    } catch (error: any) {
      toast.error(error.message || "Error saving vehicle");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (carType: CarType) => {
    setEditingCarType(carType);
    setFormData({
      name: carType.name,
      pricePerKm: carType.pricePerKm.toString(),
      description: carType.description,
      image: carType.image,
      capacity: carType.capacity.toString(),
      isActive: carType.isActive,
    });
    setDialogOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setCarToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!carToDelete) return;
    try {
      const result: ApiResponse = await api.delete(`/car-types/${carToDelete}`);
      if (!result.success) throw new Error(result.error || 'Failed to delete vehicle');
      toast.success(result?.message || "Vehicle deactivated successfully");
      fetchCarTypes();
    } catch (error: any) {
      toast.error(error.message || "Error deleting vehicle");
    } finally {
      setDeleteDialogOpen(false);
      setCarToDelete(null);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      pricePerKm: "",
      description: "",
      image: "",
      capacity: "",
      isActive: true,
    });
    setEditingCarType(null);
  };

  if (loading && carTypes.length === 0) {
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
           <h2 className="text-2xl font-bold tracking-tight">Fleet Categories</h2>
           <p className="text-sm text-muted-foreground font-medium">Manage available vehicle types and pricing.</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="rounded-2xl h-11 px-6 font-bold uppercase text-[0.625rem] tracking-widest gap-2">
              <Plus className="h-4 w-4" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-[2.5rem] p-8 md:p-10 max-w-2xl border-none shadow-2xl bg-background">
            <DialogHeader className="mb-4">
              <DialogTitle className="text-3xl font-bold tracking-tight">
                {editingCarType ? "Edit Vehicle Info" : "New Vehicle Type"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <div className="grid gap-2">
                <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Vehicle Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="rounded-2xl h-12 bg-muted/50 border-none focus-visible:ring-primary"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="pricePerKm" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Price per KM (₹)</Label>
                  <Input
                    id="pricePerKm"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.pricePerKm}
                    onChange={(e) => setFormData({ ...formData, pricePerKm: e.target.value })}
                    className="rounded-2xl h-12 bg-muted/50 border-none"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="capacity" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Capacity (Pax)</Label>
                  <Input
                    id="capacity"
                    type="number"
                    min="1"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    className="rounded-2xl h-12 bg-muted/50 border-none"
                    required
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Brief Description</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="rounded-2xl h-12 bg-muted/50 border-none"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="image" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Visual Image URL</Label>
                <Input
                  id="image"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="rounded-2xl h-12 bg-muted/50 border-none"
                  placeholder="https://..."
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border">
                <Label htmlFor="isActive" className="text-sm font-bold">Category Status</Label>
                <div className="flex items-center gap-3">
                   <span className="text-[0.625rem] font-bold uppercase tracking-tighter opacity-60">{formData.isActive ? 'Available' : 'Disabled'}</span>
                   <Switch
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-12 rounded-2xl font-bold uppercase tracking-widest text-xs" disabled={loading}>
                {editingCarType ? "Synchronize Changes" : "Create Category"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {carTypes.map((carType) => (
          <Card key={carType._id} className={`group overflow-hidden rounded-[2.5rem] border-2 transition-all duration-500 hover:shadow-xl hover:border-primary/20 ${!carType.isActive ? "opacity-60 grayscale-[0.5]" : ""}`}>
            <CardHeader className="p-0 relative overflow-hidden h-48 bg-muted">
               {carType.image ? (
                 <img 
                   src={carType.image} 
                   alt={carType.name}
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                 />
               ) : (
                 <div className="w-full h-full flex items-center justify-center">
                    <Car className="w-16 h-16 text-muted-foreground opacity-20" />
                 </div>
               )}
               <div className="absolute top-4 right-4 flex gap-2 pt-2">
                  <Button
                    variant="secondary"
                    size="icon"
                    className="rounded-xl h-9 w-9 bg-white/90 backdrop-blur shadow-sm hover:bg-white"
                    onClick={() => handleEdit(carType)}
                  >
                    <Edit className="h-4 w-4 text-indigo-600" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="rounded-xl h-9 w-9 bg-white/90 backdrop-blur shadow-sm hover:bg-white hover:text-red-600"
                    onClick={() => handleDeleteClick(carType._id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
               </div>
            </CardHeader>
            <CardContent className="p-6">
               <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{carType.name}</h3>
                    <p className="text-xs text-muted-foreground font-medium line-clamp-1">{carType.description || 'Professional transport solution'}</p>
                  </div>
                  <div className={`px-2.5 py-1 rounded-full text-[0.5625rem] font-bold uppercase tracking-widest ${carType.isActive ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' : 'bg-muted text-muted-foreground border'}`}>
                    {carType.isActive ? 'Active' : 'Disabled'}
                  </div>
               </div>
               
               <div className="grid grid-cols-2 gap-4 bg-muted/30 p-4 rounded-3xl border border-border/40">
                  <div className="space-y-1">
                     <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Receipt className="w-3 h-3" />
                        <span className="text-[0.5625rem] font-bold uppercase tracking-widest">Rate / KM</span>
                     </div>
                     <p className="text-lg font-bold text-emerald-600 tracking-tighter">₹{carType.pricePerKm}</p>
                  </div>
                  <div className="space-y-1">
                     <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Users className="w-3 h-3" />
                        <span className="text-[0.5625rem] font-bold uppercase tracking-widest">Capacity</span>
                     </div>
                     <p className="text-lg font-bold tracking-tighter">{carType.capacity} Pax</p>
                  </div>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-[2.5rem] p-8 border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-bold">Archive Category?</AlertDialogTitle>
            <AlertDialogDescription className="text-base font-medium opacity-70">
              Are you sure you want to deactivate this vehicle type? It will be hidden from the reservation engine until re-enabled.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-4 gap-3">
            <AlertDialogCancel className="rounded-2xl h-12 font-bold uppercase tracking-widest text-[0.625rem]">Cancel</AlertDialogCancel>
            <AlertDialogAction 
                onClick={confirmDelete}
                className="rounded-2xl h-12 font-bold uppercase tracking-widest text-[0.625rem] bg-red-600 hover:bg-red-700 shadow-xl shadow-red-900/20"
            >
                Confirm Deactivation
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {carTypes.length === 0 && !loading && (
        <div className="text-center py-20 bg-muted/20 rounded-[3rem] border-2 border-dashed">
          <p className="text-muted-foreground font-bold uppercase tracking-widest text-sm">Fleet Inventory Empty</p>
        </div>
      )}
    </div>
  );
};



export default VehicleManagement;