'use client';

import React, { useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin } from 'lucide-react';
import { useGoogleMaps } from '@/provider/GoogleMapsProvider';

interface LocationAutocompleteProps {
  label: string;
  value: string;
  onChange: (address: string, lat: number, lng: number) => void;
  placeholder?: string;
  icon?: React.ReactNode;
}

export default function LocationAutocomplete({
  label,
  value,
  onChange,
  placeholder = 'Enter location',
  icon,
}: LocationAutocompleteProps) {
  const { isLoaded } = useGoogleMaps();
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  useEffect(() => {
    if (!inputRef.current || !isLoaded) return;

    // Initialize Google Places Autocomplete
    autocompleteRef.current = new google.maps.places.Autocomplete(inputRef.current, {
      componentRestrictions: { country: 'in' }, // Restrict to India
      fields: ['formatted_address', 'geometry'],
    });

    // Listen for place selection
    autocompleteRef.current.addListener('place_changed', () => {
      const place = autocompleteRef.current?.getPlace();
      if (place?.geometry?.location && place?.formatted_address) {
        onChange(
          place.formatted_address,
          place.geometry.location.lat(),
          place.geometry.location.lng()
        );
      }
    });

    return () => {
      if (autocompleteRef.current) {
        google.maps.event.clearInstanceListeners(autocompleteRef.current);
      }
    };
  }, [isLoaded, onChange]);

  return (
    <div className="space-y-2">
      <Label htmlFor={label} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon || <MapPin className="h-5 w-5" />}
        </div>
        <Input
          ref={inputRef}
          type="text"
          placeholder={isLoaded ? placeholder : 'Loading maps...'}
          value={value}
          onChange={(e) => onChange(e.target.value, 0, 0)}
          className="pl-10"
          disabled={!isLoaded}
        />
      </div>
    </div>
  );
}