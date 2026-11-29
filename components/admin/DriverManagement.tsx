// components/admin/DriverManagement.tsx
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Plus,
  Edit,
  Trash2,
  Loader2,
  Phone,
  Mail,
  Car,
  MapPin,
  Star,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { useAdmin } from './AdminProvider';
import { toast } from 'sonner';

interface Driver {
  _id: string;
  name: string;
  phone: string;
  email: string;
  licenseNumber: string;
  vehicleType: string[];
  vehicleNumber: string;
  vehicleModel: string;
  rating: number;
  totalTrips: number;
  status: 'available' | 'busy' | 'offline';
  isActive: boolean;
  address: string;
  city: string;
  state: string;
  experience: number;
  createdAt: string;
}

const DriverManagement = () => {
  const { 
    drivers, 
    fetchDrivers, 
    handleSaveDriver, 
    handleDeleteDriver, 
    saving, 
    deleting,
    isLoading: loading 
  } = useAdmin();

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    licenseNumber: '',
    vehicleType: [] as string[],
    vehicleNumber: '',
    vehicleModel: '',
    address: '',
    city: '',
    state: '',
    experience: '',
    status: 'available' as 'available' | 'busy' | 'offline',
  });

  useEffect(() => {
    fetchDrivers();
  }, [fetchDrivers]);

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      licenseNumber: '',
      vehicleType: [],
      vehicleNumber: '',
      vehicleModel: '',
      address: '',
      city: '',
      state: '',
      experience: '',
      status: 'available',
    });
  };

  const handleAddDriver = () => {
    resetForm();
    setAddDialogOpen(true);
  };

  const handleEditDriver = (driver: Driver) => {
    setSelectedDriver(driver);
    setFormData({
      name: driver.name,
      phone: driver.phone,
      email: driver.email,
      licenseNumber: driver.licenseNumber,
      vehicleType: driver.vehicleType,
      vehicleNumber: driver.vehicleNumber,
      vehicleModel: driver.vehicleModel,
      address: driver.address,
      city: driver.city,
      state: driver.state,
      experience: driver.experience.toString(),
      status: driver.status,
    });
    setEditDialogOpen(true);
  };

  const handleDeleteClick = (driver: Driver) => {
    setSelectedDriver(driver);
    setDeleteDialogOpen(true);
  };

  const onSaveDriver = async () => {
    if (!formData.name || !formData.phone || !formData.email || !formData.licenseNumber || 
        formData.vehicleType.length === 0 || !formData.vehicleNumber || !formData.vehicleModel ||
        !formData.address || !formData.city || !formData.state || !formData.experience) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      await handleSaveDriver(formData, selectedDriver?._id);
      setAddDialogOpen(false);
      setEditDialogOpen(false);
      resetForm();
    } catch (error) {
       // toast handled in provider
    }
  };

  const onDeleteDriver = async () => {
    if (!selectedDriver) return;
    try {
      await handleDeleteDriver(selectedDriver._id);
      setDeleteDialogOpen(false);
      setSelectedDriver(null);
    } catch (error) {
       // toast handled in provider
    }
  };

  const toggleVehicleType = (type: string) => {
    setFormData(prev => ({
      ...prev,
      vehicleType: prev.vehicleType.includes(type)
        ? prev.vehicleType.filter(t => t !== type)
        : [...prev.vehicleType, type]
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Drivers ({drivers.length})</h3>
          <p className="text-sm text-gray-500">Manage your driver fleet</p>
        </div>
        <Button onClick={handleAddDriver} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Driver
        </Button>
      </div>

      {drivers.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No drivers found. Add your first driver!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {drivers.map((driver) => (
            <Card key={driver._id} className="border-l-4 border-l-blue-500">
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
                        {driver.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-semibold">{driver.name}</h4>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{driver.rating.toFixed(1)}</span>
                          <span className="text-gray-400">•</span>
                          <span>{driver.totalTrips} trips</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Badge className={getStatusColor(driver.status)}>
                        {driver.status}
                      </Badge>
                      {driver.isActive ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="h-3 w-3" />
                      <span>{driver.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="h-3 w-3" />
                      <span>{driver.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Car className="h-3 w-3" />
                      <span>{driver.vehicleModel} - {driver.vehicleNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="h-3 w-3" />
                      <span>{driver.city}, {driver.state}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-2">
                    {driver.vehicleType.map((type) => (
                      <Badge key={type} variant="outline" className="text-xs">
                        {type}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2 border-t">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditDriver(driver)}
                      className="flex-1 gap-2"
                    >
                      <Edit className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeleteClick(driver)}
                      className="flex-1 gap-2"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add/Edit Driver Dialog */}
      <Dialog 
        open={addDialogOpen || editDialogOpen} 
        onOpenChange={(open) => {
          if (!open) {
            setAddDialogOpen(false);
            setEditDialogOpen(false);
            setSelectedDriver(null);
            resetForm();
          }
        }}
      >
        <DialogContent className="sm:max-w-[37.5rem] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedDriver ? 'Edit Driver' : 'Add New Driver'}
            </DialogTitle>
            <DialogDescription>
              {selectedDriver ? 'Update driver information' : 'Add a new driver to your fleet'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="9876543210"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="driver@example.com"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="license">License Number *</Label>
                <Input
                  id="license"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                  placeholder="DL1234567890"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Vehicle Types *</Label>
              <div className="flex flex-wrap gap-2">
                {['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Tempo Traveller'].map((type) => (
                  <Button
                    key={type}
                    type="button"
                    size="sm"
                    variant={formData.vehicleType.includes(type) ? 'default' : 'outline'}
                    onClick={() => toggleVehicleType(type)}
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="vehicleNumber">Vehicle Number *</Label>
                <Input
                  id="vehicleNumber"
                  value={formData.vehicleNumber}
                  onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                  placeholder="GJ01AB1234"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="vehicleModel">Vehicle Model *</Label>
                <Input
                  id="vehicleModel"
                  value={formData.vehicleModel}
                  onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                  placeholder="Toyota Innova"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Street address"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Ahmedabad"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="state">State *</Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="Gujarat"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="experience">Experience (years) *</Label>
                <Input
                  id="experience"
                  type="number"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  placeholder="5"
                />
              </div>
            </div>

            {selectedDriver && (
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="busy">Busy</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setAddDialogOpen(false);
                setEditDialogOpen(false);
                setSelectedDriver(null);
                resetForm();
              }}
              disabled={saving}
            >
              Cancel
            </Button>            <Button onClick={onSaveDriver} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                selectedDriver ? 'Update Driver' : 'Add Driver'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
 
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete driver{' '}
              <strong>{selectedDriver?.name}</strong>. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={onDeleteDriver}
              disabled={deleting}
              className="bg-red-600 hover:bg-red-700"
            >

              {deleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete Driver'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DriverManagement;