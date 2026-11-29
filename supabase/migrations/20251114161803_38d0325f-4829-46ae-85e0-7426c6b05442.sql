-- Add passengers and luggage columns to bookings table
ALTER TABLE public.bookings 
ADD COLUMN IF NOT EXISTS passengers INTEGER DEFAULT 1,
ADD COLUMN IF NOT EXISTS luggage INTEGER DEFAULT 1;