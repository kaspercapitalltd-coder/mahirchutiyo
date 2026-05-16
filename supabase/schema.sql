-- Run this SQL in your Supabase SQL Editor

-- Create the orders table
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    
    -- Plan details
    plan_name TEXT NOT NULL,
    plan_price NUMERIC NOT NULL,
    plan_duration TEXT NOT NULL,
    
    -- Customer details
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    mobile TEXT NOT NULL,
    telegram_id TEXT NOT NULL,
    
    -- Payment details
    utr_number TEXT NOT NULL UNIQUE,
    payment_method TEXT DEFAULT 'UPI' NOT NULL,
    status TEXT DEFAULT 'pending' NOT NULL,
    
    -- Meta data
    ip_address TEXT,
    user_agent TEXT,
    agreed_terms BOOLEAN NOT NULL DEFAULT false,
    agreed_sebi BOOLEAN NOT NULL DEFAULT false
);

-- Add index on utr_number for fast lookups
CREATE INDEX IF NOT EXISTS orders_utr_number_idx ON public.orders(utr_number);
CREATE INDEX IF NOT EXISTS orders_status_idx ON public.orders(status);

-- Set up Row Level Security (RLS)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (for the checkout page)
-- NOTE: We are doing the insert server-side using the Service Role Key, 
-- but if using ANON KEY, uncomment the following policy:
-- CREATE POLICY "Allow anonymous order creation" 
-- ON public.orders 
-- FOR INSERT 
-- TO anon
-- WITH CHECK (true);

-- Enable automatic updated_at timestamp
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_orders_updated_at
BEFORE UPDATE ON public.orders
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- Disable RLS for service_role inserts as we will handle insertions in a secure Next.js API route
-- The service role key inherently bypasses RLS, so no policy is strictly needed if using it.
