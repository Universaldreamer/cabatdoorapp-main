'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Phone, Mail, Users, Luggage } from 'lucide-react';
import { PriceDetail } from '@/types';
import { useTranslation } from 'react-i18next';

interface GuestBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    userName: string;
    userPhone: string;
    userEmail: string;
    numberOfPersons: number;
    numberOfLuggage: number;
  }) => void;
  selectedCar: PriceDetail | null;
  loading: boolean;
}

export default function GuestBookingModal({
  isOpen,
  onClose,
  onSubmit,
  selectedCar,
  loading,
}: GuestBookingModalProps) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    userName: '',
    userPhone: '',
    userEmail: '',
    numberOfPersons: 1,
    numberOfLuggage: 0,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name.includes('number') ? parseInt(value) || 0 : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.userName.trim()) {
      newErrors.userName = 'Name is required';
    }

    if (!formData.userPhone.trim()) {
      newErrors.userPhone = t('booking.phoneRequired');
    } else if (!/^[+]?[0-9]{10,15}$/.test(formData.userPhone.replace(/\s/g, ''))) {
      newErrors.userPhone = t('booking.phoneInvalid');
    }

    if (!formData.userEmail.trim()) {
      newErrors.userEmail = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.userEmail)) {
      newErrors.userEmail = 'Invalid email address';
    }

    if (formData.numberOfPersons < 1) {
      newErrors.numberOfPersons = 'At least 1 person required';
    }

    if (selectedCar && formData.numberOfPersons > selectedCar.capacity) {
      newErrors.numberOfPersons = `This car can accommodate maximum ${selectedCar.capacity} persons`;
    }

    if (formData.numberOfLuggage < 0) {
      newErrors.numberOfLuggage = 'Luggage cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[31.25rem]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Complete Your Booking</DialogTitle>
          <DialogDescription>
            {selectedCar && (
              <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>{selectedCar.carTypeName}</strong> • ₹{selectedCar.totalPrice.toFixed(2)}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {selectedCar.distanceText} • {selectedCar.durationText}
                </p>
              </div>
            )}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userName">Full Name *</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="userName"
                name="userName"
                type="text"
                placeholder="Enter your name"
                value={formData.userName}
                onChange={handleChange}
                className={`pl-10 ${errors.userName ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.userName && (
              <p className="text-xs text-red-500">{errors.userName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="userPhone">{t('booking.phoneNumber')} *</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="userPhone"
                name="userPhone"
                type="tel"
                placeholder={t('booking.phonePlaceholder')}
                value={formData.userPhone}
                onChange={handleChange}
                className={`pl-10 ${errors.userPhone ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.userPhone && (
              <p className="text-xs text-red-500">{errors.userPhone}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="userEmail">Email Address *</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="userEmail"
                name="userEmail"
                type="email"
                placeholder="your@email.com"
                value={formData.userEmail}
                onChange={handleChange}
                className={`pl-10 ${errors.userEmail ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.userEmail && (
              <p className="text-xs text-red-500">{errors.userEmail}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="numberOfPersons">Number of Persons *</Label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="numberOfPersons"
                  name="numberOfPersons"
                  type="number"
                  min="1"
                  max={selectedCar?.capacity || 10}
                  value={formData.numberOfPersons}
                  onChange={handleChange}
                  className={`pl-10 ${errors.numberOfPersons ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.numberOfPersons && (
                <p className="text-xs text-red-500">{errors.numberOfPersons}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="numberOfLuggage">Number of Luggage</Label>
              <div className="relative">
                <Luggage className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="numberOfLuggage"
                  name="numberOfLuggage"
                  type="number"
                  min="0"
                  value={formData.numberOfLuggage}
                  onChange={handleChange}
                  className={`pl-10 ${errors.numberOfLuggage ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.numberOfLuggage && (
                <p className="text-xs text-red-500">{errors.numberOfLuggage}</p>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? 'Booking...' : 'Confirm Booking'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}